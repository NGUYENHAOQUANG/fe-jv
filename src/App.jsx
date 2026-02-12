import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import routers from "@/router/routers";
import { Suspense, useEffect, useState } from "react";
import { SideBarProvider } from "./contexts/SideBarProvider";
import SideBar from "./components/SideBar/SideBar";
import { SearchBarProvider } from "./contexts/SearchBarProvider";
import Search from "./components/Search/Search";
import { ToastProvider } from "./contexts/ToastProvider";
import { StoreProvider } from "./contexts/StoreProvider";
import { OurShopProvider } from "./contexts/OurShopProvider";
import { StepperProvider } from "./contexts/StepperProvider";
import LoadingPage from "./components/LoadingPage/LoadingPage";
import ScrollTopButton from "./components/ScrollTop/ScrollTop";

// --- Hàm đệ quy để render Route lồng nhau (Quan trọng) ---
const renderRoutes = (routes) => {
  return routes.map((route, index) => {
    const Component = route.component;

    // Nếu route có children, render Route cha bao bọc Route con
    if (route.children && route.children.length > 0) {
      return (
        <Route key={index} path={route.path} element={<Component />}>
          {renderRoutes(route.children)} {/* Gọi đệ quy cho con */}
        </Route>
      );
    }

    // Nếu không có children, render bình thường
    return <Route key={index} path={route.path} element={<Component />} />;
  });
};

const ScrollToTop = ({ children }) => {
  const { pathname } = useLocation();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showTransition, setShowTransition] = useState(false);

  useEffect(() => {
    setIsTransitioning(true);
    setShowTransition(true);
    window.scrollTo(0, 0);

    const fadeTimer = setTimeout(() => {
      setIsTransitioning(false);
    }, 300);

    const removeTimer = setTimeout(() => {
      setShowTransition(false);
    }, 800);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [pathname]);

  return (
    <>
      {showTransition && (
        <LoadingPage
          isSimulatingLoad={isTransitioning}
          isPageTransition={true}
        />
      )}
      {children}
    </>
  );
};

function App() {
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [showInitialLoading, setShowInitialLoading] = useState(true);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setIsInitialLoad(false);
    }, 1500);

    const removeTimer = setTimeout(() => {
      setShowInitialLoading(false);
    }, 2500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  return (
    <ToastProvider>
      <SideBarProvider>
        <SearchBarProvider>
          <OurShopProvider>
            <StepperProvider>
              <BrowserRouter>
                {" "}
                <StoreProvider>
                  <ScrollToTop>
                    <ScrollTopButton />

                    {/* Logic hiển thị Sidebar/Search của User (Giữ nguyên) */}
                    <SideBar />
                    <Search />

                    {showInitialLoading && (
                      <LoadingPage
                        isSimulatingLoad={isInitialLoad}
                        isPageTransition={false}
                      />
                    )}

                    <Suspense
                      fallback={
                        <LoadingPage
                          isSimulatingLoad={true}
                          isPageTransition={true}
                        />
                      }
                    >
                      {/* --- THAY ĐỔI Ở ĐÂY: Dùng renderRoutes thay vì map thường --- */}
                      <Routes>{renderRoutes(routers)}</Routes>
                    </Suspense>
                  </ScrollToTop>
                </StoreProvider>
              </BrowserRouter>
            </StepperProvider>
          </OurShopProvider>
        </SearchBarProvider>
      </SideBarProvider>
    </ToastProvider>
  );
}

export default App;
