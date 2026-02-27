import React, { useState } from 'react';

const AppSettings = () => {
  // ✅ Requirement: State is an object
  const [settings, setSettings] = useState({
    theme: 'light',
    fontSize: 'medium',
    soundEnabled: true
  });

  // Logic to cycle Font Size: small -> medium -> large -> small
  const changeFontSize = () => {
    const sizes = ['small', 'medium', 'large'];
    const currentIndex = sizes.indexOf(settings.fontSize);
    const nextIndex = (currentIndex + 1) % sizes.length;
    
    setSettings({ 
      ...settings, 
      fontSize: sizes[nextIndex] 
    });
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', marginTop: '10px' }}>
      <h3>App Settings</h3>
      
      {/* ✅ Requirement: Display all settings */}
      <p>
        Theme: <strong>{settings.theme}</strong> | 
        Font: <strong>{settings.fontSize}</strong> | 
        Sound: <strong>{settings.soundEnabled ? 'On' : 'Off'}</strong>
      </p>

      {/* ✅ Requirement: Buttons update only their specific setting */}
      <button onClick={() => setSettings({ ...settings, theme: settings.theme === 'light' ? 'dark' : 'light' })}>
        Toggle Theme
      </button>

      <button onClick={changeFontSize}>
        Change Font Size
      </button>

      <button onClick={() => setSettings({ ...settings, soundEnabled: !settings.soundEnabled })}>
        Toggle Sound
      </button>
    </div>
  );
};

export default AppSettings;