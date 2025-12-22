import React, { use, useState } from 'react';
import { AuthContext } from '../../Context/AuthContext';
import { MdDriveFileRenameOutline, MdEmail } from 'react-icons/md';
import { FaPhoneAlt } from 'react-icons/fa';

const MyProfile = () => {
    const { user } = use(AuthContext);
    const [img, setImg] = useState(user?.photoURL || "src/assets/profile-picture.png");
    const joinedDate = new Date(user?.metadata.creationTime)
  .toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
  });
    console.log(user);

    const handleUploadImage = (e) => {
      
    }
    return <>
    <div className="p-8 bg-gray-100 min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div>
          {/* PROFILE CARD */}
          <div className="bg-base-100 rounded-xl shadow p-6">
            <div className="bg-blue-600 flex justify-between items-center py-12 rounded-xl p-6 text-white">
              <p className="text-sm opacity-90">Profile</p>
              <p className="text-xs opacity-70">Joined in {joinedDate}</p>
            </div>

            <div className="relative -mt-10 ml-4 flex items-center">
              <div className="avatar mx-auto">
                <div className="w-40 rounded-full ring ring-base-100 ring-offset-2">
                  <img
                    src={img}
                    alt="Profile"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 text-center ml-4">
              <h2 className="text-xl font-bold">{user?.displayName}</h2>
              <p className="text-gray-500">{user?.email}</p>

              <div className="flex gap-4 text-center justify-center text-blue-600 mt-4">
                <input onChange={handleUploadImage} type='file' className="btn"  />
              </div>
            </div>
          </div>

          {/* DIRECT DEPOSIT */}
          {/* <div className="bg-base-100 p-6 shadow rounded-xl border mt-6">
            <h3 className="text-lg font-semibold mb-2">
              PayPal Direct Deposit
            </h3>
            <p className="text-gray-500 text-sm">
              Get paid early with Direct Deposit. Use your money to shop,
              spend or send.
            </p>
            <button className="link text-blue-600 mt-2">
              Set up Direct Deposit
            </button>
          </div> */}
        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-2 space-y-6">

          <div className="bg-base-100 p-6 shadow rounded-xl">
            <div className="flex gap-2 items-center mb-4">
              <MdDriveFileRenameOutline />
              <h3 className="text-lg font-semibold">User Name</h3>
            </div>

            <div className="rounded-xl flex justify-between items-center">
              <div>
                <input type='text' className="font-medium mt-1 w-full outline-none" defaultValue={user?.displayName} disabled />
              </div>
              <button className="btn text-blue-600">Edit</button>
            </div>
          </div>

          {/* EMAILS */}
          <div className="bg-base-100 p-6 shadow rounded-xl">
            <div className="flex gap-2 items-center mb-4">
              <MdEmail />
              <h3 className="text-lg font-semibold">Emails</h3>
            </div>

            <div className="rounded-xl flex justify-between items-center">
              <div>
                <p className="font-medium mt-1">
                  {user?.email}
                </p>
              </div>
              <button className="btn text-blue-600">Edit</button>
            </div>
          </div>

          {/* PHONE NUMBERS */}
          <div className="bg-base-100 p-6 shadow rounded-xl">
            <div className="flex gap-2 items-center mb-4">
              <FaPhoneAlt />
              <h3 className="text-lg font-semibold">Phone numbers</h3>
            </div>

            <div className="rounded-xl flex justify-between items-center">
              <div>
                <p className="font-medium mt-1">{user?.mobile || 'N/A'}</p>
                <p className="text-gray-400 text-sm">Mobile</p>
              </div>
              <button className="btn text-blue-600">Edit</button>
            </div>
          </div>

        </div>
      </div>
    </div>
        </>
};

export default MyProfile;