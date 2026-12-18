import {
  Avatar,
  Button,
  Card,
  Divider,
  Modal,
  Space,
  Tooltip,
  Typography,
  Upload,
  notification,
} from "antd";
import React, { useEffect, useState } from "react";
import * as signalR from "@microsoft/signalr";
import {
  CheckOutlined,
  CloseOutlined,
  DeleteOutlined,
  DownloadOutlined,
  EditOutlined,
  FileOutlined,
  SendOutlined,
  SmileOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import { useSelector } from "react-redux";
import { userData } from "../../store/authSlice";
import EmojiPicker from "emoji-picker-react";
import TextArea from "antd/es/input/TextArea";
import { useUploadFile } from "../../Services/UploadFileService";
import dayjs from "dayjs";
import {
  useDeleteMessage,
  useEditMessage,
} from "../../Services/MessageService";

interface ChatComponentProps {
  selectedRoom: any;
  connection: signalR.HubConnection | null;
  showMembers: boolean;
  announceJoin?: boolean;
  onJoinMessageSent?: (roomId: string) => void;
}

const getErrorMessage = (error: unknown, fallback: string) => {
  if (typeof error === "object" && error !== null && "response" in error) {
    const response = error.response;
    if (
      typeof response === "object" &&
      response !== null &&
      "data" in response
    ) {
      const data = response.data;
      if (
        typeof data === "object" &&
        data !== null &&
        "message" in data &&
        typeof data.message === "string" &&
        data.message
      ) {
        return data.message;
      }
    }
  }

  return error instanceof Error && error.message ? error.message : fallback;
};

const ChatCompent: React.FC<ChatComponentProps> = ({
  selectedRoom,
  connection,
  showMembers,
  announceJoin = false,
  onJoinMessageSent,
}) => {
  const userInfo = useSelector(userData);
  // const [connection, setConnection] = useState<signalR.HubConnection | null>(
  //   null
  // );
  const [messages, setMessages] = useState("");
  const [chat, setChat] = useState<
    {
      userName: any;
      user: string;
      message: string;
      createdAt: string;
      id?: string;
      messageType?: number;
    }[]
  >([]);
  const [typingUser, setTypingUser] = useState<string | null>(null);
  const messagesEndRef = React.useRef<HTMLDivElement | null>(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const UploadFileMutation = useUploadFile();
  const deleteMessage = useDeleteMessage();
  const [modal, modalContextHolder] = Modal.useModal();
  const [notificationApi, notificationContextHolder] =
    notification.useNotification();

  const editMessage = useEditMessage();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");

  const startEdit = (msg: any) => {
    setEditingId(msg.id);
    setEditText(msg.message);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  const saveEdit = (msg: any) => {
    const text = editText.trim();
    if (!text || text === msg.message) return cancelEdit();
    editMessage.mutate(
      { id: msg.id, content: text },
      {
        onSuccess: cancelEdit,
        onError: (error: unknown) => {
          notificationApi.error({
            message: getErrorMessage(error, "Failed to edit message."),
          });
        },
      }
    );
  };

  const confirmDelete = (id: string) => {
    modal.confirm({
      title: "Delete message?",
      content: "This will remove it for everyone in the room.",
      okText: "Delete",
      okButtonProps: { danger: true },
      cancelText: "Cancel",
      onOk: async () => {
        try {
          await deleteMessage.mutateAsync(id);
        } catch (error) {
          notificationApi.error({
            message: getErrorMessage(error, "Message deletion failed. Please try again."),
          });
        }
      },
    });
  };
  const onEmojiClick = (emojiObject: any) => {
    setMessages((prev) => prev + emojiObject.emoji);
    setShowEmojiPicker(false);
  };

  const EMOJI_ONLY =
    /^(?:\p{Extended_Pictographic}|\p{Emoji_Modifier}|\p{Regional_Indicator}|\u200D|\uFE0F|[#*0-9]\uFE0F?\u20E3|\s)+$/u;

  const getEmojiInfo = (text?: string) => {
    const value = text?.trim() ?? "";
    if (!value || !EMOJI_ONLY.test(value))
      return { isEmojiOnly: false, count: 0 };

    // Count real emojis (👍🏽 and 👨‍👩‍👧 each count as one)
    const segments =
      typeof Intl !== "undefined" && "Segmenter" in Intl
        ? [
            ...new Intl.Segmenter(undefined, {
              granularity: "grapheme",
            }).segment(value),
          ].map((s) => s.segment)
        : Array.from(value);

    const count = segments.filter((s) => s.trim()).length;
    return { isEmojiOnly: count > 0, count };
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // useEffect(() => {
  //   const newConnection = new signalR.HubConnectionBuilder()
  //     .withUrl("https://localhost:7004/chatHub")
  //     .withAutomaticReconnect()
  //     .build();

  //   setConnection(newConnection);
  // }, []);

  useEffect(() => {
    if (!connection) return;

    if (connection.state === "Disconnected") {
      connection
        .start()
        .then(() => {
          if (selectedRoom?.id) {
            connectToRoom();
          }
        })
        .catch((error: unknown) => {
          notificationApi.error({
            message: getErrorMessage(error, "Unable to connect to chat."),
          });
        });
    } else {
      // if (selectedRoom?.id) {
      //   joinRoom();
      // }
    }

    return () => {
      connection.off("UserTyping");
      connection.off("ReceiveMessage");
      connection.off("LoadHistory");
      connection.off("MessageDeleted");
    };
  }, [connection, selectedRoom?.id, notificationApi]);

  const connectToRoom = () => {
    if (connection?.state === "Connected" && selectedRoom?.id) {
      connection.on("UserTyping", (roomId: any, userName: string) => {
        if (roomId === selectedRoom?.id && userName !== userInfo?.name) {
          setTypingUser(userName);
          setTimeout(() => setTypingUser(null), 1000);
        }

      });
      connection.on("LoadHistory", (historyMessages: any[]) => {
        const formatted = historyMessages.map((m) => ({
          user: m.senderId.id,
          userName: m.senderId?.name,
          // message: m.content,
          message: m.content || m.fileUrl,
          fileName: m.fileName,
          messageType: m.messageType,
          createdAt: m.createdAt,
          id: m.id,
          isEdited: m.isEdited,
        }));
        setChat(formatted);
      });
      connection.on(
        "ReceiveMessage",
        (roomId, userId, userName, message, createdAt) => {
          if (roomId === selectedRoom?.id) {
            setChat((prevChat) => [
              ...prevChat,
              {
                roomId: roomId,
                user: userId,
                userName: userName,
                message: message.content || message.fileUrl,
                fileName: message.fileName,
                messageType: message.messageType,
                // message: message.content,
                createdAt: createdAt,
                id: message.id,
                isEdited: message.isEdited,
              },
            ]);
          }
        }
      );
      connection.on("MessageDeleted", (roomId: string, messageId: string) => {
        if (roomId === selectedRoom?.id) {
          setChat((prev) => prev.filter((m) => m.id !== messageId));
        }
      });
      connection.on(
        "MessageEdited",
        (roomId: string, messageId: string, content: string) => {
          if (roomId === selectedRoom?.id) {
            setChat((prev) =>
              prev.map((m) =>
                m.id === messageId
                  ? { ...m, message: content, isEdited: true }
                  : m
              )
            );
          }
        }
      );

      connection
        .invoke(
          "JoinRoom",
          selectedRoom.id,
          selectedRoom.name,
          userInfo?.id,
          userInfo?.name,
          announceJoin
        )
        .then(() => {
          if (announceJoin) {
            onJoinMessageSent?.(selectedRoom.id);
          }
        })
        .catch((error: unknown) => {
          notificationApi.error({
            message: getErrorMessage(error, "Unable to join chat room."),
          });
        });
    }
  };

  useEffect(() => {
    if (!connection || connection.state !== "Connected" || !selectedRoom?.id)
      return;

    connectToRoom();

    return () => {
      connection.off("UserTyping");
      connection.off("ReceiveMessage");
      connection.off("LoadHistory");
      connection.off("MessageDeleted");
    };
  }, [selectedRoom?.id, connection, announceJoin, onJoinMessageSent]);

  const sendMessage = async () => {
    if (
      !selectedRoom?.id ||
      !selectedRoom?.name ||
      !userInfo?.id ||
      !userInfo?.name
    ) {
      notificationApi.error({
        message: "Unable to send message. Required chat information is missing.",
      });
      return;
    }
    if (!messages.trim()) return;
    if (!connection || connection.state !== "Connected") {
      notificationApi.error({ message: "Chat is not connected. Please retry." });
      return;
    }

    try {
      await connection.invoke(
        "SendMessage",
        selectedRoom?.id,
        selectedRoom?.name,
        userInfo?.id,
        userInfo?.name,
        messages
      );
      setMessages("");
    } catch (error) {
      notificationApi.error({
        message: getErrorMessage(error, "Message could not be sent."),
      });
    }
  };
  // const allMessages = [
  //   ...(data || []).map(
  //     (m: {
  //       id: any;
  //       senderId: any;
  //       senderName: any;
  //       content: any;
  //       createdAt: any;
  //     }) => ({
  //       id: m.id,
  //       user: m.senderId,
  //       userName: m.senderName,
  //       message: m.content,
  //       createdAt: m.createdAt,
  //     })
  //   ),
  //   ...chat,
  // ];

  useEffect(() => {
    scrollToBottom();
  }, [chat]);

  const handleKeyDown = (event: any) => {
    if (event.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <div className="chat-messages" style={{ width: "100%" }}>
      {modalContextHolder}
      {notificationContextHolder}
      {chat?.map((msg: any, index: any) => {
        const prevMsg = chat[index - 1];
        const currentDate = dayjs(msg?.createdAt).format("MMMM DD, YYYY");
        const prevDate = prevMsg
          ? dayjs(prevMsg.createdAt).format("MMMM DD, YYYY")
          : null;
        const showDate = currentDate !== prevDate;
        const getFormattedDate = (_: any) => {
          const today = dayjs().startOf("day");
          const messageDate = dayjs(currentDate).startOf("day");
          const diffDays = today.diff(messageDate, "day");

          if (diffDays === 0) return "Today";
          if (diffDays === 1) return "Yesterday";
          if (diffDays < 7) return messageDate.format("dddd");
          return messageDate.format("DD MMM YYYY");
        };
        const emojiInfo =
          msg?.messageType === 1 && editingId !== msg.id
            ? getEmojiInfo(msg.message)
            : { isEmojiOnly: false, count: 0 };
        const isBigEmoji = emojiInfo.isEmojiOnly && emojiInfo.count <= 3;
        const emojiSize =
          emojiInfo.count === 1 ? 48 : emojiInfo.count === 2 ? 40 : 34;

        return (
          <div key={msg.id}>
            {showDate && (
              <div className="text-center">
                <Typography.Title
                  level={5}
                  style={{
                    fontSize: "12px",
                    margin: "20px 0",
                    color: "#45629bff",
                    fontStyle: "normal",
                    letterSpacing: "0.2px",
                    padding: "6px 14px",
                    borderRadius: "16px",
                    display: "inline-block",
                    backgroundColor: "#F3F4F6",
                    border: "1px solid #E5E7EB",
                  }}
                >
                  {getFormattedDate(currentDate)}
                </Typography.Title>
              </div>
            )}
            <div
              // key={index}
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent:
                  msg?.messageType === 4
                    ? "center"
                    : msg?.user === userInfo?.id
                      ? "flex-end"
                      : "flex-start",
                marginBottom: "10px",
              }}
            >
              {userInfo?.id !== msg?.user && msg.messageType !== 4 && (
                <Avatar
                  className="mr-8 "
                  style={{
                    backgroundColor: "#457B9D",
                    color: "#fff",
                    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
                    width: 40,
                    height: 40,
                    fontSize: "16px",
                  }}
                >
                  {msg?.userName?.charAt(0).toUpperCase()}
                </Avatar>
              )}
              <Tooltip
                title={
                  msg?.user === userInfo?.id &&
                  msg?.messageType !== 4 &&
                  editingId !== msg.id ? (
                    <div
                      style={{
                        minWidth: "100%",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-start",
                        gap: 4,
                      }}
                    >
                      {msg.messageType === 1 && (
                        <>
                          <Button
                            className="p-16"
                            type="text"
                            size="small"
                            icon={<EditOutlined />}
                            onClick={() => startEdit(msg)}
                          >
                            Edit
                          </Button>
                          <Divider style={{ margin: "4px 0" }} />
                        </>
                      )}
                      <Button
                        type="text"
                        className="p-16"
                        size="small"
                        danger
                        icon={<DeleteOutlined />}
                        onClick={() => confirmDelete(msg.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  ) : null
                }
                color="#fff"
                arrow={false}
                placement="topRight"
              >
                <div style={{ display: "flex", flexDirection: "column" }}>
                  {userInfo?.id !== msg?.user && msg.messageType !== 4 && (
                    <div
                      style={{
                        fontWeight: 600,
                        color: "#333",
                        marginBottom: "4px",
                      }}
                    >
                      {msg?.userName}
                    </div>
                  )}

                  <div
                    style={{
                      backgroundColor: isBigEmoji
                        ? "transparent"
                        : msg?.messageType === 4
                          ? "#e3e2e2ff"
                          : msg?.user === userInfo?.id
                            ? "#1D3557"
                            : "#F0F4F7",
                      color: isBigEmoji
                        ? "#888"
                        : msg?.messageType === 4
                          ? "#666565ff"
                          : msg?.user === userInfo?.id
                            ? "#fff"
                            : "#1D3557",
                      padding: isBigEmoji
                        ? "0 4px"
                        : msg?.messageType === 3 ||
                            msg?.messageType === 2 ||
                            msg?.messageType === 4
                          ? "6px"
                          : "12px 18px",
                      boxShadow: isBigEmoji
                        ? "none"
                        : "0 4px 12px rgba(0, 0, 0, 0.08)",

                      borderRadius: msg?.messageType === 4 ? "8px" : "20px",
                      borderBottomLeftRadius:
                        msg?.messageType === 4
                          ? "6px"
                          : msg?.user === userInfo?.id
                            ? "20px"
                            : "4px",
                      borderBottomRightRadius:
                        msg?.messageType === 4
                          ? "6px"
                          : msg?.user === userInfo?.id
                            ? "4px"
                            : "20px",

                      wordWrap: "break-word",
                      animation: "fade-in 0.3s ease-out",
                      position: "relative",
                    }}
                  >
                    <div
                      className={`${msg?.messageType === 4 ? "d-flex" : ""}`}
                    >
                      {msg?.messageType === 4 ? (
                        <div
                          style={{
                            fontStyle: "italic",
                          }}
                        >
                          {msg?.user === userInfo?.id
                            ? `You ${msg.message}`
                            : `${msg.userName} ${msg.message}`}
                        </div>
                      ) : (
                        <>
                          {msg?.messageType === 1 &&
                            (editingId === msg.id ? (
                              <div style={{ minWidth: 240 }}>
                                <TextArea
                                  value={editText}
                                  autoFocus
                                  autoSize={{ minRows: 1, maxRows: 6 }}
                                  onChange={(e) => setEditText(e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter" && !e.shiftKey) {
                                      e.preventDefault();
                                      saveEdit(msg);
                                    }
                                    if (e.key === "Escape") cancelEdit();
                                  }}
                                />
                                <div
                                  style={{
                                    display: "flex",
                                    justifyContent: "flex-end",
                                    gap: 8,
                                    marginTop: 8,
                                  }}
                                >
                                  <Space size={6}>
                                    <Button
                                      size="small"
                                      type="text"
                                      shape="round"
                                      icon={<CloseOutlined />}
                                      onClick={cancelEdit}
                                      style={{
                                        color: "rgba(255,255,255,0.85)",
                                      }}
                                    >
                                      Cancel
                                    </Button>
                                    <Button
                                      size="small"
                                      shape="round"
                                      icon={<CheckOutlined />}
                                      loading={editMessage.isPending}
                                      disabled={
                                        !editText.trim() ||
                                        editText.trim() === msg.message
                                      }
                                      onClick={() => saveEdit(msg)}
                                      style={{
                                        backgroundColor: "#fff",
                                        color: "#1D3557",
                                        border: "none",
                                        fontWeight: 600,
                                      }}
                                    >
                                      Save
                                    </Button>
                                  </Space>
                                </div>
                              </div>
                            ) : (
                              <span
                                style={
                                  isBigEmoji
                                    ? {
                                        fontSize: emojiSize,
                                        lineHeight: 1.2,
                                        letterSpacing: 2,
                                      }
                                    : undefined
                                }
                              >
                                {msg.message}
                                {msg.isEdited && (
                                  <span
                                    style={{
                                      fontSize: 10,
                                      opacity: 0.7,
                                      marginLeft: 6,
                                      fontStyle: "italic",
                                    }}
                                  >
                                    (edited)
                                  </span>
                                )}
                              </span>
                            ))}

                          {msg?.messageType === 2 && (
                            <Card
                              size="small"
                              hoverable
                              style={{
                                width: 250,
                                borderRadius: "12px",
                                overflow: "hidden",
                                position: "relative",
                              }}
                              bodyStyle={{ padding: 0 }}
                            >
                              <a
                                href={msg.message}
                                target="_blank"
                                // rel="noopener noreferrer"
                                // download
                                // style={{
                                //   position: "absolute",
                                //   top: "8px",
                                //   right: "8px",
                                //   backgroundColor: "rgba(0,0,0,0.5)",
                                //   borderRadius: "50%",
                                //   padding: "4px",
                                //   display: "flex",
                                //   alignItems: "center",
                                //   justifyContent: "center",
                                // }}
                              >
                                <img
                                  src={msg.message}
                                  alt="uploaded"
                                  style={{
                                    width: "100%",
                                    display: "block",
                                  }}
                                />
                                {/* <DownloadOutlined
                                style={{ color: "#fff", fontSize: "16px" }}
                              /> */}
                              </a>
                            </Card>
                          )}

                          {msg?.messageType === 3 && (
                            <div
                              style={{
                                padding: "12px 18px",
                                borderRadius: "20px",
                                borderBottomLeftRadius:
                                  msg?.user === userInfo?.id ? "20px" : "4px",
                                borderBottomRightRadius:
                                  msg?.user === userInfo?.id ? "4px" : "20px",
                                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
                                backgroundColor:
                                  msg?.user === userInfo?.id
                                    ? "rgba(255,255,255,0.1)"
                                    : "#E8F0F7",
                                display: "flex",
                                alignItems: "center",
                                gap: "12px",
                              }}
                            >
                              <FileOutlined
                                style={{ fontSize: "24px", flexShrink: 0 }}
                              />
                              <div style={{ flex: 1, overflow: "hidden" }}>
                                <Typography.Text
                                  strong
                                  ellipsis
                                  style={{
                                    color:
                                      msg?.user === userInfo?.id
                                        ? "#fff"
                                        : "#1D3557",
                                  }}
                                >
                                  {msg.fileName || "File"}
                                </Typography.Text>
                              </div>
                              <a
                                href={msg.message}
                                target="_blank"
                                rel="noopener noreferrer"
                                download
                              >
                                <Button
                                  shape="circle"
                                  icon={<DownloadOutlined />}
                                  style={{
                                    backgroundColor:
                                      msg?.user === userInfo?.id
                                        ? "rgba(255,255,255,0.2)"
                                        : "#1D3557",
                                    color:
                                      msg?.user === userInfo?.id
                                        ? "#fff"
                                        : "#fff",
                                    border: "none",
                                    flexShrink: 0,
                                  }}
                                />
                              </a>
                            </div>
                          )}
                        </>
                      )}

                      {/* <span className="mr-8 ">{msg?.message}</span> */}

                      <small
                        className="mt-12 ml-8"
                        style={{
                          float: "right",
                          fontSize: "10px",
                          color: isBigEmoji
                            ? "#888"
                            : msg?.messageType === 4
                              ? "#888"
                              : msg?.user === userInfo?.id
                                ? "rgba(255,255,255,0.7)"
                                : "#888",
                        }}
                      >
                        {new Date(msg?.createdAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </small>
                    </div>
                  </div>
                </div>
              </Tooltip>
            </div>
          </div>
        );
      })}

      {typingUser && (
        <div className="fs-12" style={{ position: "absolute", bottom: "65px" }}>
          {typingUser} is typing...
        </div>
      )}
      <div ref={messagesEndRef} className="mb-64" />

      <div
        className="d-flex chat-composer"
        style={{
          position: "fixed",
          bottom: 10,
          left: 320,
          right: showMembers ? 320 : 10,
          alignItems: "flex-end",
        }}
      >
        {/* <Upload
          showUploadList={false}
          beforeUpload={(file: File) => {
            UploadFileMutation.mutate({
              file,
              roomId: selectedRoom.id,
              roomName: selectedRoom.name,
              userId: userInfo.id,
              userName: userInfo.name,
            });
            return false;
          }}
        >
          <Button icon={<UploadOutlined />} className="mr-16 mt-12"></Button>
        </Upload> */}
        <Upload
          showUploadList={false}
          beforeUpload={(file: File) => {
            UploadFileMutation.mutate({
              file,
              roomId: selectedRoom.id,
              roomName: selectedRoom.name,
              userId: userInfo.id,
              userName: userInfo.name,
            });
            return false;
          }}
        >
          <Button icon={<UploadOutlined />} className="mr-16 mt-12"></Button>
        </Upload>

        <div style={{ position: "relative", flex: 1 }} className="mr-16">
          <TextArea
            // className="mr-16"
            placeholder="Type your message..."
            autoSize={{ minRows: 2, maxRows: 4 }}
            style={{ borderRadius: 8, borderColor: "gray", width: "100%" }}
            value={messages}
            onKeyDown={handleKeyDown}
            onChange={(e) => {
              setMessages(e.target.value);
              if (connection) {
                setTimeout(() => {
                  if (connection) {
                    connection.invoke(
                      "Typing",
                      selectedRoom?.id,
                      userInfo?.name
                    );
                  }
                }, 500);
              }
            }}
          />
          <SmileOutlined
            style={{
              position: "absolute",
              right: 10,
              top: "50%",
              transform: "translateY(-50%)",
              fontSize: 20,
              cursor: "pointer",
              color: "#888",
            }}
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
          />

          {showEmojiPicker && (
            <div className="chat-emoji-picker">
              <EmojiPicker
                onEmojiClick={onEmojiClick}
                width="100%"
                height="100%"
              />
            </div>
          )}
        </div>
        <Button
          type="primary"
          shape="circle"
          className="mr-16 mt-4"
          icon={<SendOutlined />}
          size="large"
          onClick={sendMessage}
          disabled={!messages.trim()}
          style={{
            backgroundColor: messages.trim() ? "#457B9D" : "#ced0d2ff",
            border: "none",
            color: messages.trim() ? "#ced0d2ff" : "gray",
            transition: "background-color 0.3s ease",
          }}
        />
      </div>
    </div>
  );
};

export default ChatCompent;
