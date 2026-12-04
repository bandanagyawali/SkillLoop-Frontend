
export const initialMessages = [
  {
    id: "conversation-01",
    participants: ["student-01", "student-02"],
    messages: [
      {
        id: "message-01",
        senderId: "student-02",
        text: "Hey! I saw your interest in React.",
        time: "10:30 AM",
      },
      {
        id: "message-02",
        senderId: "student-01",
        text: "Yes! I am currently learning React.",
        time: "10:32 AM",
      },
    ],
  },
  {
    id: "conversation-02",
    participants: ["student-01", "student-05"],
    messages: [
      {
        id: "message-03",
        senderId: "student-05",
        text: "Would you like to practice web development together?",
        time: "Yesterday",
      },
    ],
  },
  {
    id: "conversation-03",
    participants: ["student-01", "student-15"],
    messages: [
      {
        id: "message-04",
        senderId: "student-15",
        text: "I can help you with SQL and database concepts.",
        time: "Yesterday",
      },
    ],
  },
];
