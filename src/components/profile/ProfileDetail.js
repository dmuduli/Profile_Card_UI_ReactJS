import React, { useState, useRef, useEffect } from 'react';
import './ProfileDetail.css';

export default function ProfileDetail({ name, location, role, posts, followers }) {
  const [followed, setFollowed] = useState(false);
  const [followerCount, setFollowerCount] = useState(followers);

  const dob = new Date('1990-04-17T00:00:00');
  const now = new Date();
  const initialTotalHours = parseInt(localStorage.getItem('totalHours')) ||
    Math.floor((now.getTime() - dob.getTime()) / (1000 * 60 * 60));

  const [totalHours, setTotalHours] = useState(initialTotalHours);

  const defaultImg = './cropped_circle_image.png';
  const storedImg = localStorage.getItem('profileImage');
  const [profileImage, setProfileImage] = useState(storedImg || defaultImg);

  const fileInputRef = useRef();

  useEffect(() => {
    localStorage.setItem('profileImage', profileImage);
  }, [profileImage]);

  useEffect(() => {
    localStorage.setItem('totalHours', totalHours);
  }, [totalHours]);

  const handleFollow = () => {
    if (!followed) {
      setFollowed(true);
      setFollowerCount(prev => prev + 1);
    }
  };

  const increaseHour = () => setTotalHours(prev => prev + 1);
  const decreaseHour = () => setTotalHours(prev => Math.max(0, prev - 1));

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const validTypes = ['image/jpeg', 'image/png', 'image/gif'];
    if (!validTypes.includes(file.type)) {
      return alert('Only JPG, PNG, GIF formats supported.');
    }
    if (file.size > 2 * 1024 * 1024) {
      return alert('File size must be less than 2MB.');
    }
    const url = URL.createObjectURL(file);
    setProfileImage(url);
  };

  const getAgeDetails = (hours) => {
    const futureDate = new Date(dob.getTime() + hours * 3600000);
    let years = futureDate.getFullYear() - dob.getFullYear();
    let months = futureDate.getMonth() - dob.getMonth();
    let days = futureDate.getDate() - dob.getDate();
    if (days < 0) {
      months--;
      const mm = new Date(futureDate.getFullYear(), futureDate.getMonth(), 0);
      days += mm.getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }
    const hour24 = futureDate.getHours();
    const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
    const ampm = hour24 >= 12 ? 'PM' : 'AM';
    return { years, months, days, hour12, ampm };
  };

  const ageDetails = getAgeDetails(totalHours);

  return (
    <div className='profile-top-section'>
      <div className='text-center position-relative'>
        <div className='profile-image-wrapper'>
          <img src={profileImage} alt='Profile' className='profile-img' />
          <button
            className='btn btn-sm btn-light upload-btn'
            onClick={() => fileInputRef.current.click()}
            title='Upload Image'>
            <i className='bi bi-camera-fill'></i>
          </button>
          <input
            type='file'
            accept='image/*'
            ref={fileInputRef}
            onChange={handleImageChange}
            className='d-none'
          />
        </div>
        <h4 className='mt-3 fw-bold text-white'>{name}</h4>
        <p className='mb-1 text-white'>{location}</p>
        <p className='fw-semibold text-white'>{role}</p>

        <div className='age-section mt-3'>
          <h5 className='text-white'>Age</h5>
          <div className='text-white small'>
            {ageDetails.years} year(s), {ageDetails.months} month(s), {ageDetails.days} day(s), {ageDetails.hour12} {ageDetails.ampm}
          </div>
          <div className='d-flex justify-content-center align-items-center mt-2'>
            <button className='btn btn-link text-white p-2' onClick={decreaseHour}>
              <i className='bi bi-dash-circle'></i>
            </button>
            <h5 className='text-white fw-bold mx-2 mb-0'>
              {ageDetails.hour12} {ageDetails.ampm}
            </h5>
            <button className='btn btn-link text-white p-2' onClick={increaseHour}>
              <i className='bi bi-plus-circle'></i>
            </button>
          </div>
        </div>

        <button
          className={`btn btn-sm rounded-pill px-4 fw-bold mt-3 ${
            followed ? 'btn-secondary' : 'btn-light btn-text-color'
          }`}
          onClick={handleFollow}
          disabled={followed}>
          {followed ? 'Followed' : 'Follow'}
        </button>
      </div>

      <div className='d-flex justify-content-center gap-5 mt-4 border-top pt-3'>
        <div className='post-counter text-center'>
          <h4 className='text-white fw-bold'>{posts}</h4>
          <p className='text-white small'>Posts</p>
        </div>
        <div className='followers-section text-center'>
          <h4 className='text-white fw-bold'>{followerCount}</h4>
          <p className='text-white small'>Followers</p>
        </div>
      </div>
    </div>
  );
}