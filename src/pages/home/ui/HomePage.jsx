import React from 'react';
import SectionOne from '../../../widgets/hero-section/index.js';
import Directions from '../../../widgets/directions/index.js';
import Steps from '../../../widgets/steps/index.js';
import FAQ from '../../../widgets/faq/index.js';
import Form from '../../../features/lead-form/index.js';
import styles from './HomePage.module.scss';

function HomePage() {
  return (
    <div className={styles.page}>
      <SectionOne />
      <Directions />
      <Steps />
      <FAQ />
      <Form />
    </div>
  );
}

export default HomePage;
