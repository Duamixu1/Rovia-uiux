import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  PREVIEW_NOW,
  fontScaleOptions,
  getFeedbackFeeling,
  getFeelingMeta,
  getRecommendedTraining,
  getReminderCopy,
  getReviewReminder,
  getTrainingById,
  loadAppData,
  pageVariants,
  reducedVariants,
  screenTabMap,
  showTabBar,
  STORAGE_KEY,
  timelineEvents,
  trainingFeedbackOptions,
} from "./lib/appModel.js";
import { BottomTabBar } from "./components/ui.jsx";
import { ScreenRenderer } from "./screens/ScreenRenderer.jsx";

function App() {
  const [screen, setScreen] = useState("login");
  const [history, setHistory] = useState([]);
  const [appData, setAppData] = useState(loadAppData);
  const [selectedTrainingId, setSelectedTrainingId] = useState("breath-reset");
  const [selectedEventId, setSelectedEventId] = useState("meeting-overload");
  const [sessionKey, setSessionKey] = useState(0);
  const [sessionFeedback, setSessionFeedback] = useState(trainingFeedbackOptions[0]);
  const [followUpEnabled, setFollowUpEnabled] = useState(false);
  const [celebrationGoalId, setCelebrationGoalId] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
    }
  }, [appData]);

  useEffect(() => {
    const scaleOption = fontScaleOptions.find((item) => item.id === appData.fontScale) || fontScaleOptions[0];
    document.documentElement.style.setProperty("--font-scale", String(scaleOption.scale));
  }, [appData.fontScale]);

  const navigate = useCallback(
    (next) => {
      setHistory((current) => [...current, screen]);
      setScreen(next);
    },
    [screen],
  );

  const goBack = useCallback(() => {
    setHistory((current) => {
      const copy = [...current];
      const prev = copy.pop();

      if (prev) {
        setScreen(prev);
      }

      return copy;
    });
  }, []);

  const handleTabPress = useCallback((tabId) => {
    setHistory([]);
    setScreen(tabId);
  }, []);

  const updatePreferences = useCallback((field, value) => {
    setAppData((current) => ({
      ...current,
      preferences: {
        ...current.preferences,
        [field]: value,
      },
    }));
  }, []);

  const toggleTaskType = useCallback((taskType) => {
    setAppData((current) => {
      const exists = current.preferences.taskTypes.includes(taskType);
      const nextTaskTypes = exists
        ? current.preferences.taskTypes.filter((item) => item !== taskType)
        : [...current.preferences.taskTypes, taskType];

      return {
        ...current,
        preferences: {
          ...current.preferences,
          taskTypes: nextTaskTypes,
        },
      };
    });
  }, []);

  const setCurrentFeeling = useCallback((feelingId) => {
    setAppData((current) => ({
      ...current,
      currentFeelingId: feelingId,
      feelingLoggedAt: "刚刚",
    }));
  }, []);

  const startTraining = useCallback(
    (trainingId) => {
      setSelectedTrainingId(trainingId);
      setSessionKey((value) => value + 1);
      setSessionFeedback(trainingFeedbackOptions[0]);
      setFollowUpEnabled(false);
      navigate("training-session");
    },
    [navigate],
  );

  const openEvent = useCallback(
    (eventId) => {
      setSelectedEventId(eventId);
      navigate("event-sheet");
    },
    [navigate],
  );

  const updateEventNote = useCallback((eventId, field, value) => {
    setAppData((current) => ({
      ...current,
      eventNotes: {
        ...current.eventNotes,
        [eventId]: {
          activity: "",
          feeling: "",
          interrupted: false,
          outcome: "未响应",
          ...(current.eventNotes[eventId] || {}),
          [field]: value,
        },
      },
    }));
  }, []);

  const markReminderIgnored = useCallback(() => {
    setAppData((current) => {
      const nextIgnoredCount = current.reminderState.ignoredCount + 1;

      if (nextIgnoredCount >= 2) {
        return {
          ...current,
          reminderState: {
            ...current.reminderState,
            level: "elevated",
            ignoredCount: nextIgnoredCount,
            mutedToday: true,
            lastAction: "今天同类提醒已自动降频",
          },
        };
      }

      return {
        ...current,
        reminderState: {
          ...current.reminderState,
          level: "standard",
          ignoredCount: nextIgnoredCount,
          lastAction: "10 分钟后系统升级了一次提醒强度",
        },
      };
    });
  }, []);

  const resetReminderCycle = useCallback((followUpScheduled = false) => {
    setAppData((current) => ({
      ...current,
      reminderState: {
        level: "light",
        ignoredCount: 0,
        mutedToday: false,
        followUpScheduled,
        lastAction: followUpScheduled ? "训练后 10 分钟将做一次状态追踪" : "已响应提醒并回到训练支持",
      },
    }));
  }, []);

  const finishTraining = useCallback(
    (destination) => {
      const training = getTrainingById(selectedTrainingId);
      const feelingAfterTraining = getFeedbackFeeling(sessionFeedback);

      setAppData((current) => ({
        ...current,
        currentFeelingId: feelingAfterTraining,
        feelingLoggedAt: "刚刚",
        trainingHistory: [
          {
            id: `history-${Date.now()}`,
            title: training.title,
            date: "刚刚",
            completed: true,
            feedback: sessionFeedback,
          },
          ...current.trainingHistory,
        ].slice(0, 6),
      }));

      resetReminderCycle(followUpEnabled);
      navigate(destination);
    },
    [followUpEnabled, navigate, resetReminderCycle, selectedTrainingId, sessionFeedback],
  );

  const setFontScale = useCallback((fontScale) => {
    setAppData((current) => ({
      ...current,
      fontScale,
    }));
  }, []);

  const completeGoal = useCallback((goalId) => {
    setAppData((current) => ({
      ...current,
      goals: current.goals.map((goal) => {
        if (goal.id !== goalId) return goal;

        return {
          ...goal,
          completed: true,
          status: "已完成",
        };
      }),
    }));
    setCelebrationGoalId(goalId);
  }, []);

  const dismissGoalCelebration = useCallback(() => {
    setCelebrationGoalId(null);
  }, []);

  const addResonancePost = useCallback((quote) => {
    if (!quote.trim()) return;

    setAppData((current) => ({
      ...current,
      resonancePosts: [
        {
          id: `resonance-${Date.now()}`,
          quote: quote.trim(),
          tag: "来自你刚刚写下的片段",
        },
        ...current.resonancePosts,
      ].slice(0, 8),
    }));
  }, []);

  const addRule = useCallback((rule) => {
    setAppData((current) => ({
      ...current,
      rules: [
        {
          id: `rule-${Date.now()}`,
          ...rule,
        },
        ...current.rules,
      ].slice(0, 6),
    }));
  }, []);

  const activeTab = screenTabMap[screen] || null;
  const hasTabBar = showTabBar.has(screen);
  const activeTraining = getTrainingById(selectedTrainingId);
  const activeEvent = timelineEvents.find((item) => item.id === selectedEventId) || timelineEvents[2];
  const currentFeeling = getFeelingMeta(appData.currentFeelingId);
  const recommendedTraining = getRecommendedTraining(appData.currentFeelingId);
  const reminderCopy = getReminderCopy(appData.reminderState);
  const reviewReminder = getReviewReminder(PREVIEW_NOW);
  const fontScaleLabel = (fontScaleOptions.find((item) => item.id === appData.fontScale) || fontScaleOptions[0]).label;

  return (
    <div className="app-root">
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          className="screen-container"
          variants={shouldReduceMotion ? reducedVariants : pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: shouldReduceMotion ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}
        >
          <ScreenRenderer
            screenId={screen}
            navigate={navigate}
            goBack={goBack}
            appData={appData}
            currentFeeling={currentFeeling}
            recommendedTraining={recommendedTraining}
            activeTraining={activeTraining}
            activeEvent={activeEvent}
            sessionKey={sessionKey}
            sessionFeedback={sessionFeedback}
            setSessionFeedback={setSessionFeedback}
            followUpEnabled={followUpEnabled}
            setFollowUpEnabled={setFollowUpEnabled}
            startTraining={startTraining}
            openEvent={openEvent}
            updatePreferences={updatePreferences}
            toggleTaskType={toggleTaskType}
            setCurrentFeeling={setCurrentFeeling}
            updateEventNote={updateEventNote}
            finishTraining={finishTraining}
            reminderCopy={reminderCopy}
            markReminderIgnored={markReminderIgnored}
            setFontScale={setFontScale}
            fontScaleLabel={fontScaleLabel}
            completeGoal={completeGoal}
            celebrationGoalId={celebrationGoalId}
            dismissGoalCelebration={dismissGoalCelebration}
            addResonancePost={addResonancePost}
            addRule={addRule}
            reviewReminder={reviewReminder}
          />
        </motion.div>
      </AnimatePresence>

      {hasTabBar && <BottomTabBar activeTab={activeTab} onTabPress={handleTabPress} />}
    </div>
  );
}

export default App;
