
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { useAuth } from "./AuthContext";
import { initialUsers } from "../data/users";
import { initialHelpRequests } from "../data/helpRequests";
import { initialMessages } from "../data/messages";

const AppDataContext = createContext(null);

const REQUESTS_KEY = "skillloop_help_requests";
const MESSAGES_KEY = "skillloop_messages";
const USERS_KEY = "skillloop_demo_users";

function loadData(key, initialData) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : initialData;
  } catch {
    return initialData;
  }
}

export function AppDataProvider({ children }) {
  const { user } = useAuth();

  const [users, setUsers] = useState(() =>
    loadData(USERS_KEY, initialUsers)
  );

  const [helpRequests, setHelpRequests] = useState(() =>
    loadData(REQUESTS_KEY, initialHelpRequests)
  );

  const [conversations, setConversations] = useState(() =>
    loadData(MESSAGES_KEY, initialMessages)
  );

  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem(REQUESTS_KEY, JSON.stringify(helpRequests));
  }, [helpRequests]);

  useEffect(() => {
    localStorage.setItem(MESSAGES_KEY, JSON.stringify(conversations));
  }, [conversations]);

  function createHelpRequest(requestData) {
    if (!user) return;

    const newRequest = {
      id: `request-${Date.now()}`,
      userId: user.id,
      ...requestData,
      createdAt: new Date().toISOString(),
      status: "Open",
    };

    setHelpRequests((previous) => [newRequest, ...previous]);
  }

  function deleteHelpRequest(requestId) {
    setHelpRequests((previous) =>
      previous.filter((request) => request.id !== requestId)
    );
  }

  function updateProfile(updatedData) {
    if (!user) return;

    setUsers((previous) =>
      previous.map((student) =>
        student.id === user.id
          ? { ...student, ...updatedData }
          : student
      )
    );
  }

  function sendMessage(conversationId, messageText) {
    if (!user || !messageText.trim()) return;

    const newMessage = {
      id: `message-${Date.now()}`,
      senderId: user.id,
      text: messageText.trim(),
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setConversations((previous) =>
      previous.map((conversation) =>
        conversation.id === conversationId
          ? {
              ...conversation,
              messages: [...conversation.messages, newMessage],
            }
          : conversation
      )
    );
  }

  const currentUser =
    users.find((student) => student.id === user?.id) || user;

  const otherUsers = users.filter(
    (student) => student.id !== user?.id
  );

  const myRequests = helpRequests.filter(
    (request) => request.userId === user?.id
  );

  const value = {
    users,
    currentUser,
    otherUsers,
    helpRequests,
    myRequests,
    conversations,
    createHelpRequest,
    deleteHelpRequest,
    updateProfile,
    sendMessage,
  };

  return (
    <AppDataContext.Provider value={value}>
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const context = useContext(AppDataContext);

  if (!context) {
    throw new Error("useAppData must be used inside AppDataProvider");
  }

  return context;
}
