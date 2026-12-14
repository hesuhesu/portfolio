import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import NotFound from '../page/NotFound';
import Login from '../page/login/Login';
import OtpLogin from '../page/login/OtpLogin';
import Splash from '../page/splash/Splash';
import Home from '../page/home/Home';
import HomeListeningRecord from '../page/home/HomeListeningRecord';
import PublicLayout from '../common/layout/PublicLayout';
import PrivateLayout from '../common/layout/PrivateLayout';
import PublicLayoutPublish from '@/publishing/common/layout/PublicLayoutPublish';
import PublicPublishRouter from '@/publishing/sources/PublicPublishRouter';
import PrivateLayoutPublish from '@/publishing/common/layout/PrivateLayoutPublish';
import PrivatePublishRouter from '@/publishing/sources/PrivatePublishRouter';
import SplashPublish from '@/publishing/sources/Splash';
import ListeningRecordPractice from '@/page/listening-record/ListeningRecordPractice';
import ListeningRecordPracticeComplete from '@/page/listening-record/ListeningRecordPracticeComplete';
import ListeningRecordSurvey from '@/page/listening-record/ListeningRecordSurvey';
import ListeningRecordFreeComment from '@/page/listening-record/ListeningRecordFreeComment';
import ListeningRecordComplete from '@/page/listening-record/ListeningRecordComplete';
import ListeningRecordRoundDetail from '@/page/listening-record/ListeningRecordRoundDetail';
import FittingGuide from '@/page/listening-record/FittingGuide';
import Point from '@/page/point/Point';
import MyCareJourney from '@/page/mycare/MyCareJourney';
import MyCareDocument from '@/page/mycare/MyCareDocument';
import MyCareDocumentModal from '@/page/mycare/MyCareDocumentModal';
import MyHearing from '@/page/myhearing/MyHearing';
import ClaimManage from '@/page/myhearing/ClaimManage';
import MyHearingWarranty from '@/page/myhearing/MyHearingWarranty';
import RedirectListeningRecordPath from '@/router/RedirectListeningRecordPath';

const path = import.meta.env.VITE_URL_PATH ?? '/';

const RouterConfig = createBrowserRouter([
  {
    path: path,
    element: <App />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Splash />,
      },
      {
        path: 'splash',
        element: <Splash />,
      },
      {
        path: 'listening-record',
        element: <RedirectListeningRecordPath />,
      },
      {
        path: 'listening-record/*',
        element: <RedirectListeningRecordPath />,
      },
      {
        path: 'publish',
        children: [
          {
            path: 'splash',
            element: <SplashPublish />,
          },
          {
            element: <PublicLayoutPublish />,
            children: [{ element: <PublicPublishRouter />, path: 'public/*' }],
          },
          {
            element: <PrivateLayoutPublish />,
            children: [{ element: <PrivatePublishRouter />, path: '*' }],
          },
        ],
      },
      {
        element: <PublicLayout />,
        children: [
          {
            path: 'login',
            element: <Login />,
          },
          {
            path: 'login/otp',
            element: <OtpLogin />,
          },
          {
            path: 'login/listening-record',
            element: <ListeningRecordPractice />,
          },
          {
            path: 'login/listening-record/complete',
            element: <ListeningRecordPracticeComplete />,
          },
          {
            path: 'login/listening-record/free-comment',
            element: <ListeningRecordFreeComment practiceMode="onboarding" />,
          },
          {
            path: 'login/fitting-guide',
            element: <FittingGuide />,
          },
        ],
      },
      {
        element: <PrivateLayout />,
        children: [
          {
            path: 'home',
            children: [
              {
                index: true,
                element: <Home />,
              },
              {
                path: 'point',
                element: <Point />,
              },
              {
                path: 'listening-record',
                element: <HomeListeningRecord />,
              },
              {
                path: 'listening-record/survey',
                element: <ListeningRecordSurvey />,
              },
              {
                path: 'listening-record/free-comment',
                element: <ListeningRecordFreeComment />,
              },
              {
                path: 'listening-record/complete',
                element: <ListeningRecordComplete />,
              },
              {
                path: 'listening-record/practice',
                element: <ListeningRecordPractice mode="loggedIn" />,
              },
              {
                path: 'listening-record/practice/complete',
                element: <ListeningRecordPracticeComplete mode="loggedIn" />,
              },
              {
                path: 'listening-record/practice/free-comment',
                element: (
                  <ListeningRecordFreeComment practiceMode="loggedIn" />
                ),
              },
              {
                path: 'listening-record/fitting-guide',
                element: <FittingGuide mode="loggedIn" />,
              },
            ],
          },
          {
            path: 'ema/:roundId/:date',
            element: <ListeningRecordRoundDetail />,
          },
          {
            path: 'mycare_journey',
            element: <MyCareJourney />,
          },
          {
            path: 'mycare_document',
            element: <MyCareDocument />,
          },
          {
            path: 'mycare_document_modal',
            element: <MyCareDocumentModal />,
          },
          {
            path: 'myhearing',
            children: [
              {
                index: true,
                element: <MyHearing />,
              },
              {
                path: 'claim',
                element: <ClaimManage />,
              },
              {
                path: 'warranty/:customerHearingAidId',
                element: <MyHearingWarranty />,
              },
            ],
          },
        ],
      },
    ],
  },
]);

export default RouterConfig;
