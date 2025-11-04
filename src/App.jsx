import React, { useState } from 'react';
import './App.css';
import { useTranslation } from 'react-i18next';
import NewHeader from './components/NewHeader'
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import CoreValues from './components/CoreValues';
import Contact from './components/Contact';
import VisionAndMission from './components/Vision';
import Objectives from './components/Objectives';
import Appointment from './components/Appointment';
import Teams from './components/Teams';
import Footer from './components/Footer';

function App() {
  const { t, i18n } = useTranslation();
  // console.log("hello world")
  return (
    <>
      <NewHeader />
      <Hero />
      <About />
      <VisionAndMission />
      <Services />
      <Objectives />
      <CoreValues />
      <Appointment />
      <Contact />
      <Teams />
      <Footer />
    </>
  )
}

export default App
