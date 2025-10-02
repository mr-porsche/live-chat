import { createContext, useContext, useState } from 'react';
import { AuthContext } from './AuthContext';
import toast from 'react-hot-toast';
import { useEffect } from 'react';

export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [unseenMsgs, setUnseenMsgs] = useState({});

  const { axios, socket } = useContext(AuthContext);

  const getUsers = async () => {
    try {
      const { data } = await axios.get('/api/messages/users');
      if (data.success) {
        setUsers(data.users);
        setUnseenMsgs(data.unseenMsgs);
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  const getMsgs = async (userId) => {
    try {
      const { data } = await axios.get(`/api/messages/${userId}`);
      if (data.success) {
        setMessages(data.messages);
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  const sendMsg = async (msgData) => {
    try {
      const { data } = await axios.post(`/api/messages/send/${selectedUser._id}`, msgData);
      if (data.success) {
        setMessages((prevMsgs) => [...prevMsgs, data.message]);
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  const subscribeToMsgs = async () => {
    if (!socket) return;

    socket.on('newMsg', (newMsg) => {
      if (selectedUser && newMsg.senderId === selectedUser._id) {
        newMsg.seen = true;
        setMessages((prevMsgs) => [...prevMsgs, newMsg]);
        axios.put(`/api/messages/mark/${newMsg._id}`);
      } else {
        setUnseenMsgs((prevUnseenMsgs) => ({
          ...prevUnseenMsgs,
          [newMsg.senderId]: prevUnseenMsgs[newMsg.senderId]
            ? prevUnseenMsgs[newMsg.senderId] + 1
            : 1,
        }));
      }
    });
  };

  const UnsubscribeToMsgs = async () => {
    if (socket) {
      socket.off('newMsg');
    }
  };

  useEffect(() => {
    subscribeToMsgs();
    return () => UnsubscribeToMsgs();
  }, [socket, selectedUser]);

  const values = {
    messages,
    users,
    selectedUser,
    setSelectedUser,
    unseenMsgs,
    setUnseenMsgs,
    getUsers,
    getMsgs,
    sendMsg,
  };

  return <ChatContext.Provider value={values}>{children}</ChatContext.Provider>;
};
