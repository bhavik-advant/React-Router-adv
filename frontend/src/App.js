// Challenge / Exercise

// done - 1. Add five new (dummy) page components (content can be simple <h1> elements)
//    - HomePage
//    - EventsPage
//    - EventDetailPage
//    - NewEventPage
//    - EditEventPage
// done - 2. Add routing & route definitions for these five pages
//    - / => HomePage
//    - /events => EventsPage
//    - /events/<some-id> => EventDetailPage
//    - /events/new => NewEventPage
//    - /events/<some-id>/edit => EditEventPage
// done - 3. Add a root layout that adds the <MainNavigation> component above all page components
// done - 4. Add properly working links to the MainNavigation
// done - 5. Ensure that the links in MainNavigation receive an "active" class when active
// done - 6. Output a list of dummy events to the EventsPage
//    Every list item should include a link to the respective EventDetailPage
// done - 7. Output the ID of the selected event on the EventDetailPage
// done -BONUS: Add another (nested) layout route that adds the <EventNavigation> component above all /events... page components
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from './pages/HomePage';
import EventPage, { loader as eventsLoader } from "./pages/EventPage";
// import MainNavigation from "./components/MainNavigation";
import RootLayout from "./pages/Root";
import EventDetailPage, { loader as eventDetailLoader , action as deleteEventAction} from "./pages/EventDetailPage";
import NewEventPage  from "./pages/NewEventPage";
import EditEventPage from "./pages/EditEventPage";
import EventRootLayout from "./pages/EventRoot";
import ErrorPage from "./pages/Error";
import { action as manipulateEventAction } from './components/EventForm'
import NewsletterPage, { action as newsletterAction } from './pages/Newsletter';

const router = createBrowserRouter([
  {// in this rootLayout we cannot access the "events data"
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'events',
        element: <EventRootLayout />,
        children: [
          {
            index: true,
            element: <EventPage />,
            loader: eventsLoader
          },
          {
            path: ':eventId',
            id : 'event-detail',
            loader: eventDetailLoader,
            children : [
              {
                index : true,
                element: <EventDetailPage />,
                action : deleteEventAction,
              },
              { path: 'edit', element: <EditEventPage />, action : manipulateEventAction },
            ]
          },
          { path: 'new', element: <NewEventPage /> , action : manipulateEventAction},
        ]
      },
      {
        path: 'newsletter',
        element: <NewsletterPage />,
        action: newsletterAction,
      },
    ]
  },

])

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
