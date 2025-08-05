import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import AboutMe from './components/about/AboutMe';
import TechStack from './components/techStack/TechStack';
import Connect from './components/connect/Connect';
import ProfileDetail from './components/profile/ProfileDetail';

const ProfileCard = (props) => {
  const [age, setAge] = useState(props.initialAge);

  return (
    <div className="container-fluid d-flex justify-content-center align-items-center min-vh-100 bg-color-pd">
      <div className="card profile-card">
        <ProfileDetail
          profileImage={props.profileImage}
          name={props.name}
          location={props.location}
          role={props.role}
          posts={props.posts}
          age={age}
          setAge={setAge}
          followers={props.followers}
        />
        <div className='profile-bottom-section'>
          <AboutMe about={props.about} />
          <TechStack techStack={props.techStack} />
          <Connect socialLinks={props.socialLinks} />
        </div>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <ProfileCard
      name="Deepak Kumar Muduli"
      location="Gurugram, Harayana, India"
      role="UI / Frontend Developer"
      posts={1896}
      initialAge={35}
      followers={1243}
    />
  );
}
