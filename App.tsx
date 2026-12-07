
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
  StyleSheet,
  StatusBar,
} from 'react-native';

import { SafeAreaProvider } from 'react-native-safe-area-context';

// Homepage
import HomePage from './src/Academic/index';

const HomePageWithNavigation = HomePage as React.ComponentType<{
  onLogin: () => void;
  onGetStarted: () => void;
}>;

// Existing screens
import RegistrationScreen from './src/screens/RegistrationScreen';
import LoginScreen from './src/screens/LoginScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import AcademicRecordsScreen from './src/Academic/AcademicRecordsScreen';

const AcademicRecords = AcademicRecordsScreen as unknown as React.ComponentType;

// Constants and storage
import { COLORS } from './src/constants/colors';

import {
  Student,
  saveStudent,
  getStudent,
} from './src/storage/studentStorage';


function AppContent() {

  const [student, setStudent] = useState<Student | null>(null);

  const [showWelcome, setShowWelcome] = useState(true);
  const [showRegistration, setShowRegistration] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showRecords, setShowRecords] = useState(false);

  const [loading, setLoading] = useState(true);


  // Load previously saved student
  useEffect(() => {

    const loadProfile = async () => {

      try {
        const savedStudent = await getStudent();
        setStudent(savedStudent);

      } catch (error) {
        console.log('Error loading student:', error);

      } finally {
        setLoading(false);
      }

    };

    loadProfile();

  }, []);


  // Handle student registration
  const handleRegister = async (newStudent: Student) => {

    await saveStudent(newStudent);

    setStudent(newStudent);

    setShowRegistration(false);
    setShowLogin(false);
    setShowWelcome(false);

  };


  // Handle student profile update
  const handleUpdateStudent = async (updatedStudent: Student) => {

    await saveStudent(updatedStudent);

    setStudent(updatedStudent);

  };


  // Handle successful login
  const handleLoginSuccess = () => {

    setShowLogin(false);
    setShowRegistration(false);
    setShowWelcome(false);

  };


  // Show loading screen
  if (loading) {

    return (
      <View style={styles.loading}>

        <ActivityIndicator
          size="large"
          color={COLORS.electric}
        />

      </View>
    );

  }


  // Show homepage first
  if (showWelcome) {

    return (
      <HomePageWithNavigation

        onLogin={() => {
          setShowWelcome(false);
          setShowLogin(true);
        }}

        onGetStarted={() => {
          setShowWelcome(false);
          setShowRegistration(true);
        }}

      />
    );

  }


  // Show academic records
  if (showRecords) {

    return (
      <View style={styles.container}>

        <AcademicRecords />

        <Pressable
          style={styles.backBtn}
          onPress={() => setShowRecords(false)}
        >

          <Text style={styles.btnText}>
            ← Back
          </Text>

        </Pressable>

      </View>
    );

  }


  return (

    <View style={styles.container}>

      <StatusBar barStyle="light-content" />

      {/* LOGIN SCREEN */}
      {showLogin ? (

        <LoginScreen

          student={student}

          onBack={() => setShowLogin(false)}

          onLoginSuccess={handleLoginSuccess}

        />

      ) : student && !showRegistration ? (

        /* STUDENT PROFILE */
        <ProfileScreen

          student={student}

          onEdit={() => setShowRegistration(true)}

          onUpdateStudent={handleUpdateStudent}

        />

      ) : (

        /* REGISTRATION SCREEN */
        <RegistrationScreen

          onRegister={handleRegister}

          onLogin={() => setShowLogin(true)}

        />

      )}


      {/* ACADEMIC RECORDS BUTTON */}
      {student && !showRegistration && !showLogin && (

        <Pressable

          style={styles.recordsBtn}

          onPress={() => setShowRecords(true)}

        >

          <Text style={styles.btnText}>
            Academic Records & Prediction
          </Text>

        </Pressable>

      )}

    </View>

  );

}


// Main application
export default function App() {

  return (

    <SafeAreaProvider>

      <AppContent />

    </SafeAreaProvider>

  );

}


// Styles
const styles = StyleSheet.create({

  recordsBtn: {

    position: 'absolute',
    bottom: 28,
    alignSelf: 'center',
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 24,

  },

  backBtn: {

    position: 'absolute',
    top: 44,
    right: 16,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 18,

  },

  btnText: {

    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,

  },

  container: {

    flex: 1,
    backgroundColor: COLORS.background,

  },

  loading: {

    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',

  },

});
