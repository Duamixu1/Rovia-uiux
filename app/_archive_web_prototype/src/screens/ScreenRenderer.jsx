import {
  LoginScreen,
  OnboardingScreen,
  PairingScreen,
  PairSuccessScreen,
  PermissionsScreen,
  PreferencesScreen,
} from "./onboardingScreens.jsx";
import {
  AlertScreen,
  EventSheetScreen,
  HomeScreen,
  StateDetailScreen,
  TodayScreen,
} from "./coreScreens.jsx";
import {
  TrainingFeedbackScreen,
  TrainingScreen,
  TrainingSessionScreen,
} from "./trainingScreens.jsx";
import { WeeklyInsightScreen, WeeklyScreen } from "./weeklyScreens.jsx";
import {
  AnchorScreen,
  DeviceScreen,
  GoalCreateScreen,
  GoalsScreen,
  HelpScreen,
  NotificationScreen,
  PrivacyScreen,
  ProfileScreen,
  ResonanceScreen,
  RhythmProfileScreen,
  RuleEditorScreen,
} from "./profileScreens.jsx";
import {
  BluetoothErrorScreen,
  EmptyTrainingScreen,
  EmptyWeeklyScreen,
  LowDataScreen,
} from "./emptyScreens.jsx";

export function ScreenRenderer(props) {
  const { screenId } = props;

  switch (screenId) {
    case "login":
      return <LoginScreen {...props} />;
    case "onboarding":
      return <OnboardingScreen {...props} />;
    case "preferences":
      return <PreferencesScreen {...props} />;
    case "permissions":
      return <PermissionsScreen {...props} />;
    case "pairing":
      return <PairingScreen {...props} />;
    case "pair-success":
      return <PairSuccessScreen {...props} />;
    case "home":
      return <HomeScreen {...props} />;
    case "state-detail":
      return <StateDetailScreen {...props} />;
    case "today":
      return <TodayScreen {...props} />;
    case "event-sheet":
      return <EventSheetScreen {...props} />;
    case "alert":
      return <AlertScreen {...props} />;
    case "training":
      return <TrainingScreen {...props} />;
    case "training-session":
      return <TrainingSessionScreen {...props} />;
    case "training-feedback":
      return <TrainingFeedbackScreen {...props} />;
    case "weekly":
      return <WeeklyScreen {...props} />;
    case "weekly-insight":
      return <WeeklyInsightScreen {...props} />;
    case "goals":
      return <GoalsScreen {...props} />;
    case "goal-create":
      return <GoalCreateScreen {...props} />;
    case "anchor":
      return <AnchorScreen {...props} />;
    case "profile":
      return <ProfileScreen {...props} />;
    case "device":
      return <DeviceScreen {...props} />;
    case "notifications":
      return <NotificationScreen {...props} />;
    case "privacy":
      return <PrivacyScreen {...props} />;
    case "help":
      return <HelpScreen {...props} />;
    case "resonance":
      return <ResonanceScreen {...props} />;
    case "rhythm-profile":
      return <RhythmProfileScreen {...props} />;
    case "rules":
      return <RuleEditorScreen {...props} />;
    case "bluetooth-error":
      return <BluetoothErrorScreen {...props} />;
    case "low-data":
      return <LowDataScreen {...props} />;
    case "empty-weekly":
      return <EmptyWeeklyScreen {...props} />;
    case "empty-training":
      return <EmptyTrainingScreen {...props} />;
    default:
      return <HomeScreen {...props} />;
  }
}
