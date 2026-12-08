import React, { Suspense,lazy } from "react";
import { Toaster } from "react-hot-toast";
import { BrowserRouter, Route, Routes } from "react-router-dom";
const AuthRedirect = lazy(() => import("./components/AuthRedirect"));
const Protected = lazy(() => import("./components/Protected"));
const AdminLayout = lazy(() => import("./layouts/AdminLayout"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Signin = lazy(() => import("./pages/auth/Signin"));
const Member = lazy(() => import("./pages/member/Member"));
const CreateMember = lazy(() => import("./pages/member/CreateMember"));
const Category = lazy(() => import("./pages/Category/Category"));
const CreateCategory = lazy(() => import("./pages/Category/CreateCategory"));
const Book = lazy(() => import("./pages/book/Book"));
const CreateBook = lazy(() => import("./pages/book/CreateBook"));
const Borrowing = lazy(() => import("./pages/Borrowing"));
const ReturnBorrowing = lazy(() => import("./pages/Return"));
const Report = lazy(() => import("./pages/Report"));
const User = lazy(() => import("./pages/User"));
const LibrarianLayout = lazy(() => import("./layouts/LibrarianLayout"));
const Loading = lazy(() => import("./components/Loading"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Unauthorization = lazy(() => import("./pages/Unauthorization"));

function App() {
  return (
    <>
      <Toaster />
      <BrowserRouter>
        <Suspense fallback={<Loading/>}>
          {" "}
          <Routes>
            <Route
              path="/"
              element={
                <Protected allowedRole={["super", "admin"]}>
                  <AdminLayout />
                </Protected>
              }
            >
              <Route path="/" element={<Dashboard />} />
              <Route path="/member" element={<Member />} />
              <Route path="/member/create" element={<CreateMember />} />
              <Route path="/category" element={<Category />} />
              <Route path="/category/create" element={<CreateCategory />} />
              <Route path="/book" element={<Book />} />
              <Route path="/book/create" element={<CreateBook />} />
              <Route path="/borrowing" element={<Borrowing />} />
              <Route path="/return" element={<ReturnBorrowing />} />
              <Route path="/report" element={<Report />} />
              <Route path="/user" element={<User />} />
            </Route>
            <Route
              path="/librarian"
              element={
                <Protected allowedRole={["librarian"]}>
                  {" "}
                  <LibrarianLayout />{" "}
                </Protected>
              }
            >
              <Route path="borrowing" element={<Borrowing />} />
              <Route path="return" element={<ReturnBorrowing />} />
            </Route>
            <Route
              path="/signin"
              element={
                <AuthRedirect>
                  <Signin />
                </AuthRedirect>
              }
            ></Route>
            <Route path="/aunthorization" element={<Unauthorization  />}></Route>
            <Route path="*" element={<NotFound />}></Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </>
  );
}

export default App;
