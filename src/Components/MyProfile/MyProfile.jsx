import React, { use, useState } from 'react';
import { AuthContext } from '../../Context/AuthContext';
import { MdDriveFileRenameOutline, MdEmail } from 'react-icons/md';
import { FaPhoneAlt } from 'react-icons/fa';
import { updateProfile } from 'firebase/auth';
import { toast, ToastContainer } from 'react-toastify';

const MyProfile = () => {
    const { user } = use(AuthContext);

    const [savedName, setSavedName] = useState(user?.displayName || "");
    const [savedMobile, setSavedMobile] = useState(user?.mobile || "");
    const [savedImg, setSavedImg] = useState(
        user?.photoURL || "src/assets/profile-picture.png"
    );

    const [tempName, setTempName] = useState(savedName);
    const [tempMobile, setTempMobile] = useState(savedMobile);
    const [tempImg, setTempImg] = useState(savedImg);
    const [imageUrl, setImageUrl] = useState(savedImg);

    const [isEditing, setIsEditing] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);

    const joinedDate = new Date(
        user?.metadata?.creationTime
    ).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
    });

    const handleImageChange = () => {
        setTempImg(imageUrl);
        setModalOpen(false);
    };

    const handleSave = async () => {
      if(!tempName){
        toast.error('Name cannot empty');
        return;
      }
        try {
            await updateProfile(user, {
                displayName: tempName,
                photoURL: tempImg,
                phoneNumber: savedMobile,
            });

            setSavedName(tempName);
            setSavedMobile(tempMobile);
            setSavedImg(tempImg);

            setIsEditing(false);
            console.log("Firebase profile updated successfully");
        } catch (error) {
            console.error("Profile update failed:", error);
        }
    };

    const handleCancel = () => {
        setTempName(savedName);
        setTempMobile(savedMobile);
        setTempImg(savedImg);
        setImageUrl(savedImg);

        setIsEditing(false);
        setModalOpen(false);
    };

    return (
        <>
            <div className="p-8 bg-gray-100 min-h-screen">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    <div className="bg-white rounded-xl shadow-lg p-6">
                        <div className="bg-green-600 flex justify-between items-center py-14 px-4 rounded-xl text-white">
                            <p className="text-sm">Profile</p>
                            <p className="text-xs opacity-80">Joined {joinedDate}</p>
                        </div>

                        <div className="relative -mt-10 flex justify-center">
                            <div className="w-40 h-40 rounded-full overflow-hidden ring ring-white ring-offset-2">
                                <img
                                    src={isEditing ? tempImg : savedImg}
                                    alt="Profile"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>

                        <div className="mt-4 text-center space-y-2">
                            {isEditing ? (
                                <>
                                    <input
                                        type="text"
                                        value={tempName}
                                        onChange={(e) => setTempName(e.target.value)}
                                        className="border focus:border-green-600 outline-none p-2 rounded-md w-full"
                                        placeholder="Full Name"
                                    />

                                    <input
                                        type="text"
                                        value={tempMobile}
                                        onChange={(e) => setTempMobile(e.target.value)}
                                        className="border focus:border-green-600 outline-none p-2 rounded-md w-full"
                                        placeholder="Mobile Number"
                                    />
                                </>
                            ) : (
                                <>
                                    <h2 className="text-xl font-bold">{savedName}</h2>
                                    <p className="text-gray-500">{user?.email}</p>
                                </>
                            )}

                            <div className="flex flex-col items-center gap-3 mt-4">

                                {isEditing && (
                                    <button
                                        className="btn btn-outline hover:bg-green-700 text-green-700 hover:text-white border-green-700"
                                        onClick={() => setModalOpen(true)}
                                    >
                                        Change Image
                                    </button>
                                )}

                                {isEditing && (
                                    <div className="flex gap-4">
                                        <button
                                            className="btn bg-green-700 text-white hover:bg-green-900"
                                            onClick={handleSave}
                                        >
                                            Save
                                        </button>

                                        <button
                                            className="btn bg-gray-300 hover:bg-gray-400"
                                            onClick={handleCancel}
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                )}

                                {!isEditing && (
                                    <button
                                        className="btn btn-outline hover:bg-green-700 text-green-700 hover:text-white border-green-700"
                                        onClick={() => setIsEditing(true)}
                                    >
                                        Update Profile
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white p-6 shadow-lg rounded-xl">
                            <div className="flex gap-2 items-center mb-4">
                                <MdDriveFileRenameOutline />
                                <h3 className="font-semibold">User Name</h3>
                            </div>
                            <p className="font-medium">{savedName}</p>
                        </div>

                        <div className="bg-white p-6 shadow-lg rounded-xl">
                            <div className="flex gap-2 items-center mb-4">
                                <MdEmail />
                                <h3 className="font-semibold">Email</h3>
                            </div>
                            <p className="font-medium">{user?.email}</p>
                        </div>

                        <div className="bg-white p-6 shadow-lg rounded-xl">
                            <div className="flex gap-2 items-center mb-4">
                                <FaPhoneAlt />
                                <h3 className="font-semibold">Phone</h3>
                            </div>
                            <p className="font-medium">{savedMobile || "N/A"}</p>
                        </div>
                    </div>
                </div>
            </div>
            <ToastContainer hideProgressBar></ToastContainer>
            {modalOpen && (
                <div className="modal modal-open">
                    <div className="modal-box">
                        <h2 className="text-xl font-bold mb-4">Change Profile Image</h2>

                        <img
                            src={imageUrl}
                            className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                        />

                        <input
                            type="text"
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                            className="border p-2 w-full rounded-md mb-4"
                            placeholder="Enter image URL"
                        />

                        <div className="flex justify-between">
                            <button
                                className="btn bg-green-600 text-white hover:bg-green-700"
                                onClick={handleImageChange}
                            >
                                Upload
                            </button>

                            <button
                                className="btn bg-red-600 text-white hover:bg-red-700"
                                onClick={() => setModalOpen(false)}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>

                    <div
                        className="modal-backdrop"
                        onClick={() => setModalOpen(false)}
                    />
                    
                </div>
            )}
        </>
    );
};

export default MyProfile;
