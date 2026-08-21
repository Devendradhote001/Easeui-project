import { createBrowserRouter, RouterProvider, Navigate } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import ComponentLayout from "../layouts/ComponentLayout";
import HomePage from "../pages/HomePage";
import DocumentationPage from "../pages/DocumentationPage";
import ButtonPage from "../pages/components/ButtonPage";
import CardPage from "@/pages/components/CardPage";
import ModalPage from "@/pages/components/ModalPage";
import InputPage from "@/pages/components/InputPage";
import NavbarPage from "@/pages/components/NavbarPage";
import CarouselPage from "@/pages/components/CarouselPage";
import TooltipPage from "@/pages/components/TooltipPage";
import LayoutPage from "@/pages/components/LayoutPage";
import AccordionPage from "@/pages/components/AccordionPage";
import BadgePage from "@/pages/components/BadgePage";
import TabsPage from "@/pages/components/TabsPage";
import SwitchPage from "@/pages/components/SwitchPage";
import AvatarPage from "@/pages/components/AvatarPage";
import ProgressPage from "@/pages/components/ProgressPage";
import SkeletonPage from "@/pages/components/SkeletonPage";
import AlertPage from "@/pages/components/AlertPage";
import DropdownPage from "@/pages/components/DropdownPage";
import ToastPage from "@/pages/components/ToastPage";
import SheetPage from "@/pages/components/SheetPage";
import PaginationPage from "@/pages/components/PaginationPage";
import KbdPage from "@/pages/components/KbdPage";

const AppRouter = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <HomeLayout />,
      children: [
        {
          index: true,
          element: <HomePage />,
        },
        {
          path: "documentation",
          element: <DocumentationPage />,
        },
        {
          path: "docs",
          element: <Navigate to="/documentation" replace />,
        },
        {
          path: "components",
          element: <ComponentLayout />,
          children: [
            {
              index: true,
              element: <Navigate to="button" replace />,
            },
            {
              path: "button",
              element: <ButtonPage />,
            },
            {
              path: "card",
              element: <CardPage />,
            },
            {
              path: "modal",
              element: <ModalPage />,
            },
            {
              path: "input",
              element: <InputPage />,
            },
            {
              path: "navbar",
              element: <NavbarPage />,
            },
            {
              path: "carousel",
              element: <CarouselPage />,
            },
            {
              path: "tooltip",
              element: <TooltipPage />,
            },
            {
              path: "layout",
              element: <LayoutPage />,
            },
            {
              path: "accordion",
              element: <AccordionPage />,
            },
            {
              path: "badge",
              element: <BadgePage />,
            },
            {
              path: "tabs",
              element: <TabsPage />,
            },
            {
              path: "switch",
              element: <SwitchPage />,
            },
            {
              path: "avatar",
              element: <AvatarPage />,
            },
            {
              path: "progress",
              element: <ProgressPage />,
            },
            {
              path: "skeleton",
              element: <SkeletonPage />,
            },
            {
              path: "alert",
              element: <AlertPage />,
            },
            {
              path: "dropdown",
              element: <DropdownPage />,
            },
            {
              path: "toast",
              element: <ToastPage />,
            },
            {
              path: "sheet",
              element: <SheetPage />,
            },
            {
              path: "pagination",
              element: <PaginationPage />,
            },
            {
              path: "kbd",
              element: <KbdPage />,
            },
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRouter;
