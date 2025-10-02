import { useContext } from 'react';
import assets from '../assets/assets';
import { AuthContext } from '../context/AuthContext';
import { ChatContext } from '../context/ChatContext';
import { useState } from 'react';
import { useEffect } from 'react';

const RightSidebar = () => {
  const { onlineUsers, logout } = useContext(AuthContext);
  const { selectedUser, messages } = useContext(ChatContext);
  const [msgIMgs, setMsgIMgs] = useState([]);

  useEffect(() => {
    const filteredImgMsgs = messages.filter((msg) => {
      console.log(msg);
      return msg.image;
    });
    setMsgIMgs(filteredImgMsgs);
    // setMsgIMgs(messages.filter((msg) => console.log(msg), msg.image).map((msg) => msg.image));
  }, [messages]);

  return (
    selectedUser && (
      <div
        className={`bg-[#8185B2]/10 text-white w-full relative overflow-y-scroll ${selectedUser ? 'max-md:hidden' : ''}`}
      >
        {/* _______________ PROFILE INFO _______________ */}
        <div className="pt-5 flex flex-col items-center gap-2 text-xs font-light mx-auto">
          <img
            src={selectedUser?.profilePic || assets.avatar_icon}
            alt="Profile-pic"
            className="w-20 aspect-[1/1] rounded-full"
          />
          <h1 className="px-10 text-xl font-medium mx-auto flex items-center gap-2">
            {onlineUsers.includes(selectedUser._id) && (
              <p className="w-2 h-2 rounded-full bg-green-500"></p>
            )}
            {selectedUser.fullName}
          </h1>
          <p className="px-10 mx-auto">{selectedUser.bio}</p>
        </div>
        <hr className="border-[#FFFFFF50] my-4" />

        {/* _______________ SHARED MEDIA _______________ */}
        <div className="px-5 text-xs">
          <p className="text-sm text-center">Media</p>
          {msgIMgs.length > 0 ? (
            <div className="mt-2 max-h-[200px] overflow-y-scroll grid grid-cols-2 gap-4 opacity-80">
              {msgIMgs.map((msg) => (
                <div
                  key={msg._id}
                  onClick={() => window.open(msg.image)}
                  className="cursor-pointer rounded"
                >
                  <img src={msg.image} alt="" className="h-full rounded-md" />
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-gray-500 text-center italic">No media files shared yet.</p>
          )}
        </div>

        {/* _______________ LOGOUT _______________ */}
        <button
          onClick={() => logout()}
          className="absolute bottom-5 left-1/8 transform-translate-x-1/2 bg-gradient-to-r from-purple-400 to-violet-600 text-white border-none text-sm font-light py-2 px-20 rounded-full cursor-pointer"
        >
          Logout
        </button>
      </div>
    )
  );
};

export default RightSidebar;
