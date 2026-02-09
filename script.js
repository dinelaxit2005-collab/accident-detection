document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded, initializing system...');
    
    // Initialize variables
    let accidentCount = 0;
    let alertLogs = [];
    let currentStatus = 'serious';
    let isSystemActive = true;
    
    // AUTO DETECTION SYSTEM VARIABLES
    let isAutoDetectionActive = true;
    let autoDetectionCount = 29;
    let lastAutoDetectionTime = "10:13:54 PM";
    let autoDetectionInterval = null;
    
    // DOM Elements - Main System
    const accidentStatusEl = document.getElementById('accident-status');
    const accidentTimeEl = document.getElementById('accident-time');
    const policeStatusEl = document.getElementById('police-status');
    const hospitalStatusEl = document.getElementById('hospital-status');
    const hospitalTypeEl = document.getElementById('hospital-type');
    const hospitalTypeDetailEl = document.getElementById('hospital-type-detail');
    const hospitalTypeBoxEl = document.getElementById('hospital-type-box');
    const mapLinkEl = document.getElementById('google-maps-link');
    const mapCoordinatesEl = document.getElementById('map-coordinates');
    
    const monitoringStatusEl = document.getElementById('monitoring-status');
    const policeMonitorEl = document.getElementById('police-monitor');
    const hospitalMonitorEl = document.getElementById('hospital-monitor');
    const severityLevelEl = document.getElementById('severity-level');
    const weatherConditionEl = document.getElementById('weather-condition');
    const locationLinkEl = document.getElementById('location-link');
    const currentTimeEl = document.getElementById('current-time');
    const alertLogContainer = document.getElementById('alert-log-container');
    
    // AUTO DETECTION DOM ELEMENTS
    const autoSystemStatusEl = document.getElementById('auto-system-status');
    const lastAutoDetectionEl = document.getElementById('last-auto-detection');
    const totalAutoDetectionsEl = document.getElementById('total-auto-detections');
    const startAutoBtn = document.getElementById('start-auto-detection');
    const stopAutoBtn = document.getElementById('stop-auto-detection');
    const testAutoBtn = document.getElementById('test-auto-system');
    
    // Sensor elements
    const accelValueEl = document.getElementById('accel-value');
    const gpsValueEl = document.getElementById('gps-value');
    const soundValueEl = document.getElementById('sound-value');
    const cameraValueEl = document.getElementById('camera-value');
    
    // Toast notification
    const toast = document.getElementById('notification-toast');
    const toastMessage = document.getElementById('toast-message');
    
    // Initialize system
    initSystem();
    
    function initSystem() {
        console.log('Initializing system...');
        
        // Set initial time
        updateCurrentTime();
        setInterval(updateCurrentTime, 1000);
        
        // Load existing logs from localStorage
        loadLogsFromStorage();
        
        // Set up all event listeners
        setupAllEventListeners();
        
        // Initialize auto detection system
        initAutoDetectionSystem();
        
        // Show initial system notification
        setTimeout(() => {
            showNotification('🚨 Automatic Accident Detection System Activated', 'success');
        }, 1000);
        
        console.log('System initialization complete');
    }
    
    function setupAllEventListeners() {
        console.log('Setting up ALL event listeners...');
        
        // Simulation buttons
        const simulateMinorBtn = document.getElementById('simulate-minor');
        const simulateSeriousBtn = document.getElementById('simulate-serious');
        const simulateCriticalBtn = document.getElementById('simulate-critical');
        const simulateRandomBtn = document.getElementById('simulate-random');
        const triggerManualBtn = document.getElementById('trigger-manual');
        
        if (simulateMinorBtn) {
            simulateMinorBtn.addEventListener('click', () => {
                console.log('Minor accident simulation clicked');
                simulateAccident('minor');
            });
        }
        
        if (simulateSeriousBtn) {
            simulateSeriousBtn.addEventListener('click', () => {
                console.log('Serious accident simulation clicked');
                simulateAccident('serious');
            });
        }
        
        if (simulateCriticalBtn) {
            simulateCriticalBtn.addEventListener('click', () => {
                console.log('Critical accident simulation clicked');
                simulateAccident('critical');
            });
        }
        
        if (simulateRandomBtn) {
            simulateRandomBtn.addEventListener('click', () => {
                console.log('Random accident simulation clicked');
                generateRandomAccident();
            });
        }
        
        if (triggerManualBtn) {
            triggerManualBtn.addEventListener('click', () => {
                console.log('Manual detection clicked');
                triggerManualDetection();
            });
        }
        
        // System control buttons - THESE ARE THE FIXED ONES
        const resetSystemBtn = document.getElementById('reset-system');
        const refreshDataBtn = document.getElementById('refresh-data');
        const viewLogsBtn = document.getElementById('view-logs');
        
        if (resetSystemBtn) {
            console.log('Found reset system button, adding listener...');
            resetSystemBtn.addEventListener('click', function() {
                console.log('Reset system button CLICKED!');
                resetSystem();
            });
        }
        
        if (refreshDataBtn) {
            console.log('Found refresh data button, adding listener...');
            refreshDataBtn.addEventListener('click', function() {
                console.log('Refresh data button CLICKED!');
                refreshData();
            });
        }
        
        if (viewLogsBtn) {
            console.log('Found view logs button, adding listener...');
            viewLogsBtn.addEventListener('click', function() {
                console.log('View logs button CLICKED!');
                viewAllLogs();
            });
        }
        
        // Map link click
        if (mapLinkEl) {
            mapLinkEl.addEventListener('click', function(e) {
                showNotification('Opening Google Maps with accident location...', 'info');
            });
        }
        
        if (locationLinkEl) {
            locationLinkEl.addEventListener('click', function(e) {
                showNotification('Opening location on map...', 'info');
            });
        }
        
        console.log('Event listeners setup complete');
    }
    
    // AUTO DETECTION SYSTEM FUNCTIONS
    function initAutoDetectionSystem() {
        console.log('Initializing Auto Detection System...');
        
        // Set initial values
        updateAutoDetectionDisplay();
        
        // Set up event listeners for auto detection controls
        setupAutoDetectionListeners();
        
        // Start auto detection simulation if active
        if (isAutoDetectionActive) {
            startAutoDetectionSimulation();
        }
        
        // Start sensor simulation
        startSensorSimulation();
        
        console.log('Auto Detection System initialized');
    }
    
    function setupAutoDetectionListeners() {
        console.log('Setting up auto detection listeners...');
        
        // Start Auto Detection
        if (startAutoBtn) {
            startAutoBtn.addEventListener('click', function() {
                console.log('Start Auto Detection clicked');
                if (!isAutoDetectionActive) {
                    isAutoDetectionActive = true;
                    if (autoSystemStatusEl) {
                        autoSystemStatusEl.textContent = 'ACTIVE';
                        autoSystemStatusEl.classList.remove('inactive');
                        autoSystemStatusEl.classList.add('active');
                    }
                    startAutoDetectionSimulation();
                    showNotification('🚀 Auto Detection System STARTED', 'success');
                    addLogEntry(new Date().toTimeString().split(' ')[0], 'Auto System', 'Auto detection started');
                } else {
                    showNotification('Auto Detection is already active', 'info');
                }
                updateAutoDetectionDisplay();
            });
        }
        
        // Stop Auto Detection
        if (stopAutoBtn) {
            stopAutoBtn.addEventListener('click', function() {
                console.log('Stop Auto Detection clicked');
                if (isAutoDetectionActive) {
                    isAutoDetectionActive = false;
                    if (autoSystemStatusEl) {
                        autoSystemStatusEl.textContent = 'INACTIVE';
                        autoSystemStatusEl.classList.remove('active');
                        autoSystemStatusEl.classList.add('inactive');
                    }
                    stopAutoDetectionSimulation();
                    showNotification('🛑 Auto Detection System STOPPED', 'warning');
                    addLogEntry(new Date().toTimeString().split(' ')[0], 'Auto System', 'Auto detection stopped');
                } else {
                    showNotification('Auto Detection is already stopped', 'info');
                }
                updateAutoDetectionDisplay();
            });
        }
        
        // Test Auto System
        if (testAutoBtn) {
            testAutoBtn.addEventListener('click', function() {
                console.log('Test Auto System clicked');
                if (!isAutoDetectionActive) {
                    showNotification('Please start Auto Detection first', 'warning');
                    return;
                }
                
                showNotification('🔧 Testing Auto Detection System...', 'info');
                
                // Simulate test sequence
                simulateTestSequence();
            });
        }
        
        console.log('Auto detection listeners setup complete');
    }
    
    function updateAutoDetectionDisplay() {
        console.log('Updating auto detection display...');
        
        if (lastAutoDetectionEl) {
            lastAutoDetectionEl.textContent = lastAutoDetectionTime;
        }
        
        if (totalAutoDetectionsEl) {
            totalAutoDetectionsEl.textContent = 'A' + autoDetectionCount;
        }
        
        // Update button states
        if (startAutoBtn) {
            startAutoBtn.disabled = isAutoDetectionActive;
        }
        
        if (stopAutoBtn) {
            stopAutoBtn.disabled = !isAutoDetectionActive;
        }
        
        if (testAutoBtn) {
            testAutoBtn.disabled = !isAutoDetectionActive;
        }
    }
    
    function startAutoDetectionSimulation() {
        console.log('Starting auto detection simulation...');
        
        // Clear any existing interval
        if (autoDetectionInterval) {
            clearInterval(autoDetectionInterval);
            autoDetectionInterval = null;
        }
        
        // Start new simulation (every 30-60 seconds)
        autoDetectionInterval = setInterval(() => {
            if (isAutoDetectionActive && Math.random() > 0.7) {
                simulateAutoAccidentDetection();
            }
        }, 30000);
        
        console.log('Auto detection simulation started');
    }
    
    function stopAutoDetectionSimulation() {
        console.log('Stopping auto detection simulation...');
        
        if (autoDetectionInterval) {
            clearInterval(autoDetectionInterval);
            autoDetectionInterval = null;
            console.log('Auto detection simulation stopped');
        }
    }
    
    function simulateAutoAccidentDetection() {
        console.log('Simulating auto accident detection...');
        
        // Only simulate if system is active
        if (!isAutoDetectionActive) return;
        
        // Generate random accident severity
        const rand = Math.random();
        let severity;
        if (rand < 0.7) severity = 'minor';
        else if (rand < 0.9) severity = 'serious';
        else severity = 'critical';
        
        console.log('Auto detecting:', severity, 'accident');
        
        // Update detection count and time
        autoDetectionCount++;
        lastAutoDetectionTime = getCurrentTimeFormatted();
        
        // Update display
        updateAutoDetectionDisplay();
        
        // Update sensor values to show detection
        updateSensorsForDetection();
        
        // Add to log
        const timeStr = new Date().toTimeString().split(' ')[0];
        addLogEntry(timeStr, 'Auto Detect', `${severity.toUpperCase()} accident detected`);
        
        // Show notification
        showNotification(`🤖 Auto Detection: ${severity.toUpperCase()} accident detected`, 'warning');
        
        // Simulate the actual accident after a short delay
        setTimeout(() => {
            simulateAccident(severity);
        }, 1000);
    }
    
    function simulateTestSequence() {
        console.log('Starting test sequence...');
        
        // Step 1: Check sensors
        if (accelValueEl) {
            accelValueEl.textContent = 'Testing...';
            accelValueEl.classList.add('alert');
        }
        if (gpsValueEl) {
            gpsValueEl.textContent = 'Testing...';
            gpsValueEl.classList.add('alert');
        }
        if (soundValueEl) {
            soundValueEl.textContent = 'Testing...';
            soundValueEl.classList.add('alert');
        }
        if (cameraValueEl) {
            cameraValueEl.textContent = 'Testing...';
            cameraValueEl.classList.add('alert');
        }
        
        setTimeout(() => {
            // Step 2: Simulate test detection
            if (accelValueEl) {
                accelValueEl.textContent = 'High G-force detected';
            }
            
            setTimeout(() => {
                // Step 3: Complete test
                if (accelValueEl) {
                    accelValueEl.textContent = 'Detecting G-forces';
                    accelValueEl.classList.remove('alert');
                }
                if (gpsValueEl) {
                    gpsValueEl.textContent = 'Tracking location';
                    gpsValueEl.classList.remove('alert');
                }
                if (soundValueEl) {
                    soundValueEl.textContent = 'Monitoring impact sounds';
                    soundValueEl.classList.remove('alert');
                }
                if (cameraValueEl) {
                    cameraValueEl.textContent = 'Visual analysis';
                    cameraValueEl.classList.remove('alert');
                }
                
                // Update detection count for test
                autoDetectionCount++;
                lastAutoDetectionTime = getCurrentTimeFormatted();
                updateAutoDetectionDisplay();
                
                // Add log entry
                const timeStr = new Date().toTimeString().split(' ')[0];
                addLogEntry(timeStr, 'Auto System', 'System test completed successfully');
                
                showNotification('✅ Auto System Test COMPLETED', 'success');
                
                console.log('Test sequence completed');
            }, 1000);
        }, 1500);
    }
    
    function startSensorSimulation() {
        console.log('Starting sensor simulation...');
        
        // Simulate changing sensor values every 3-5 seconds
        setInterval(() => {
            if (isAutoDetectionActive) {
                // Normal sensor fluctuations
                const sensorStates = {
                    accel: ['Detecting G-forces', 'Monitoring acceleration', 'G-force normal'],
                    gps: ['Tracking location', 'GPS active', 'Location locked'],
                    sound: ['Monitoring impact sounds', 'Sound levels normal', 'Listening'],
                    camera: ['Visual analysis', 'AI processing', 'Camera ready']
                };
                
                // Randomly update sensors occasionally
                if (Math.random() > 0.8) {
                    const accelIndex = Math.floor(Math.random() * sensorStates.accel.length);
                    const gpsIndex = Math.floor(Math.random() * sensorStates.gps.length);
                    const soundIndex = Math.floor(Math.random() * sensorStates.sound.length);
                    const cameraIndex = Math.floor(Math.random() * sensorStates.camera.length);
                    
                    if (accelValueEl) {
                        accelValueEl.textContent = sensorStates.accel[accelIndex];
                    }
                    if (gpsValueEl) {
                        gpsValueEl.textContent = sensorStates.gps[gpsIndex];
                    }
                    if (soundValueEl) {
                        soundValueEl.textContent = sensorStates.sound[soundIndex];
                    }
                    if (cameraValueEl) {
                        cameraValueEl.textContent = sensorStates.camera[cameraIndex];
                    }
                }
            }
        }, 5000);
        
        console.log('Sensor simulation started');
    }
    
    function updateSensorsForDetection() {
        console.log('Updating sensors for detection...');
        
        // Set all sensors to alert state
        if (accelValueEl) {
            accelValueEl.textContent = 'HIGH G-FORCE DETECTED';
            accelValueEl.classList.add('alert');
        }
        if (gpsValueEl) {
            gpsValueEl.textContent = 'LOCATION TRACKING ACTIVE';
            gpsValueEl.classList.add('alert');
        }
        if (soundValueEl) {
            soundValueEl.textContent = 'IMPACT SOUND DETECTED';
            soundValueEl.classList.add('alert');
        }
        if (cameraValueEl) {
            cameraValueEl.textContent = 'VISUAL IMPACT CONFIRMED';
            cameraValueEl.classList.add('alert');
        }
        
        // Return to normal after 3 seconds
        setTimeout(() => {
            if (isAutoDetectionActive) {
                if (accelValueEl) {
                    accelValueEl.textContent = 'Detecting G-forces';
                    accelValueEl.classList.remove('alert');
                }
                if (gpsValueEl) {
                    gpsValueEl.textContent = 'Tracking location';
                    gpsValueEl.classList.remove('alert');
                }
                if (soundValueEl) {
                    soundValueEl.textContent = 'Monitoring impact sounds';
                    soundValueEl.classList.remove('alert');
                }
                if (cameraValueEl) {
                    cameraValueEl.textContent = 'Visual analysis';
                    cameraValueEl.classList.remove('alert');
                }
                
                console.log('Sensors returned to normal');
            }
        }, 3000);
    }
    
    // MAIN SYSTEM FUNCTIONS
    function updateCurrentTime() {
        const now = new Date();
        const dateStr = now.toISOString().split('T')[0];
        const timeStr = now.toTimeString().split(' ')[0];
        const fullDateTime = `${dateStr} ${timeStr}`;
        
        // Update all time displays
        if (accidentTimeEl) accidentTimeEl.textContent = fullDateTime;
        if (currentTimeEl) currentTimeEl.textContent = timeStr;
    }
    
    function generateRandomAccident() {
        accidentCount++;
        const severities = ['minor', 'serious', 'critical'];
        const randomSeverity = severities[Math.floor(Math.random() * severities.length)];
        
        simulateAccident(randomSeverity);
    }
    
    function simulateAccident(severity) {
        if (!isSystemActive) return;
        
        currentStatus = severity;
        accidentCount++;
        
        // Generate accident data
        const accidentData = generateAccidentData(severity);
        
        // Update left panel
        updateDetectionPanel(accidentData);
        
        // Update right panel
        updateMonitoringPanel(accidentData);
        
        // Trigger emergency alerts
        triggerEmergencyAlerts(accidentData);
        
        // Log the accident
        logAccident(accidentData);
        
        // Show notification
        showNotification(`🚨 ${severity.toUpperCase()} ACCIDENT DETECTED! Emergency services alerted.`, 'warning');
    }
    
    function generateAccidentData(severity) {
        const now = new Date();
        const dateStr = now.toISOString().split('T')[0];
        const timeStr = now.toTimeString().split(' ')[0];
        
        // Generate random coordinates
        const baseLat = 18.4514022;
        const baseLng = 83.6639364;
        const lat = (baseLat + (Math.random() * 0.01 - 0.005)).toFixed(7);
        const lng = (baseLng + (Math.random() * 0.01 - 0.005)).toFixed(7);
        
        // Weather conditions
        const weatherConditions = ['Clear', 'Cloudy', 'Rainy', 'Foggy', 'Windy'];
        const randomWeather = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
        const temp = Math.floor(Math.random() * 15) + 20;
        
        // Location names
        const locations = [
            "Main Highway, Sector 5",
            "Downtown Crossing",
            "Bridge Approach Road",
            "Industrial Area, Zone 3",
            "Residential District, Block B"
        ];
        const randomLocation = locations[Math.floor(Math.random() * locations.length)];
        
        // Severity-specific data with HOSPITAL LOGIC
        let statusText, policeStatus, hospitalStatus, survivalProb, hospitalType;
        
        switch(severity) {
            case 'minor':
                statusText = 'Minor Accident Detected';
                policeStatus = 'Police Notified (Low Priority)';
                hospitalStatus = 'Local Clinic Alerted (SMS)';
                hospitalType = 'small';
                survivalProb = '95%';
                break;
            case 'serious':
                statusText = 'Serious Accident Detected Automatically';
                policeStatus = 'Police Station Notified (SMS)';
                hospitalStatus = 'City General Hospital Alerted (SMS)';
                hospitalType = 'big';
                survivalProb = '75%';
                break;
            case 'critical':
                statusText = 'CRITICAL ACCIDENT DETECTED!';
                policeStatus = 'POLICE ALERT - HIGH PRIORITY';
                hospitalStatus = 'TRAUMA CENTER EMERGENCY TEAM DISPATCHED';
                hospitalType = 'trauma_center';
                survivalProb = '45%';
                break;
        }
        
        return {
            severity: severity,
            status: statusText,
            time: `${dateStr} ${timeStr}`,
            policeStatus: policeStatus,
            hospitalStatus: hospitalStatus,
            hospitalType: hospitalType,
            coordinates: `${lat},${lng}`,
            mapUrl: `https://www.google.com/maps?q=${lat},${lng}`,
            location: randomLocation,
            weather: `${randomWeather}, ${temp}°C`,
            survivalProbability: survivalProb,
            timestamp: now.getTime()
        };
    }
    
    function updateDetectionPanel(data) {
        if (accidentStatusEl) accidentStatusEl.textContent = data.status;
        if (accidentTimeEl) accidentTimeEl.textContent = data.time;
        if (policeStatusEl) policeStatusEl.textContent = data.policeStatus;
        if (hospitalStatusEl) hospitalStatusEl.textContent = data.hospitalStatus;
        if (mapCoordinatesEl) mapCoordinatesEl.textContent = data.mapUrl;
        if (mapLinkEl) mapLinkEl.href = data.mapUrl;
        
        // Update hospital type display
        updateHospitalTypeDisplay(data.severity, data.hospitalType);
        
        // Update status color
        if (accidentStatusEl) {
            accidentStatusEl.className = 'status-value';
            switch(data.severity) {
                case 'minor':
                    accidentStatusEl.classList.add('minor');
                    accidentStatusEl.style.color = '#27ae60';
                    break;
                case 'serious':
                    accidentStatusEl.classList.add('serious');
                    accidentStatusEl.style.color = '#e74c3c';
                    break;
                case 'critical':
                    accidentStatusEl.classList.add('critical');
                    accidentStatusEl.style.color = '#c0392b';
                    accidentStatusEl.style.animation = 'pulse 1s infinite';
                    break;
            }
        }
    }
    
    function updateHospitalTypeDisplay(severity, hospitalType) {
        let hospitalText = '';
        let hospitalClass = '';
        let detailClass = '';
        
        switch(severity) {
            case 'minor':
                hospitalText = 'Local Clinic / Small Hospital';
                hospitalClass = 'small-hospital';
                detailClass = 'small';
                break;
            case 'serious':
                hospitalText = 'City General Hospital (Big Hospital)';
                hospitalClass = 'big-hospital';
                detailClass = 'big';
                break;
            case 'critical':
                hospitalText = 'Trauma Center & Specialized Care';
                hospitalClass = 'trauma-center';
                detailClass = 'critical';
                break;
        }
        
        if (hospitalTypeEl) {
            hospitalTypeEl.textContent = hospitalText;
            hospitalTypeEl.className = `hospital-type-value ${hospitalClass}`;
        }
        
        if (hospitalTypeDetailEl) {
            hospitalTypeDetailEl.textContent = hospitalText.split('(')[0].trim();
            hospitalTypeDetailEl.className = detailClass;
        }
        
        // Show/hide hospital type box
        if (hospitalTypeBoxEl) {
            hospitalTypeBoxEl.style.display = 'block';
        }
    }
    
    function updateMonitoringPanel(data) {
        if (monitoringStatusEl) {
            monitoringStatusEl.textContent = data.severity.toUpperCase() + ' ACCIDENT DETECTED';
        }
        if (policeMonitorEl) policeMonitorEl.textContent = data.policeStatus;
        if (hospitalMonitorEl) hospitalMonitorEl.textContent = data.hospitalStatus;
        if (severityLevelEl) severityLevelEl.textContent = data.severity.toUpperCase();
        if (weatherConditionEl) weatherConditionEl.textContent = data.weather;
        if (locationLinkEl) locationLinkEl.href = data.mapUrl;
        
        // Update hospital type in monitoring panel
        updateHospitalTypeDisplay(data.severity, data.hospitalType);
        
        // Update monitoring status color
        if (monitoringStatusEl) {
            switch(data.severity) {
                case 'minor':
                    monitoringStatusEl.style.color = '#27ae60';
                    break;
                case 'serious':
                    monitoringStatusEl.style.color = '#e74c3c';
                    break;
                case 'critical':
                    monitoringStatusEl.style.color = '#c0392b';
                    break;
            }
        }
    }
    
    function triggerEmergencyAlerts(data) {
        // Simulate backend API call to PHP
        sendAlertToBackend(data);
        
        // Add to alert log
        const now = new Date();
        const timeStr = now.toTimeString().split(' ')[0];
        
        // Police alert log
        addLogEntry(timeStr, 'Police', `Alert sent for ${data.severity} accident`);
        
        // Hospital alert log with type
        setTimeout(() => {
            let hospitalMsg = '';
            switch(data.severity) {
                case 'minor':
                    hospitalMsg = `Local clinic alerted for minor accident at ${data.location}`;
                    break;
                case 'serious':
                    hospitalMsg = `City General Hospital emergency team dispatched to ${data.location}`;
                    break;
                case 'critical':
                    hospitalMsg = `Trauma center mobilized for critical accident at ${data.location}`;
                    break;
            }
            addLogEntry(timeStr, 'Hospital', hospitalMsg, data.hospitalType);
        }, 500);
        
        // Update alert count
        updateAlertCount();
    }
    
    function sendAlertToBackend(data) {
        // Create form data
        const formData = new FormData();
        formData.append('severity', data.severity);
        formData.append('time', data.time);
        formData.append('coordinates', data.coordinates);
        formData.append('location', data.location);
        formData.append('weather', data.weather);
        formData.append('hospital_type', data.hospitalType);
        
        // Send to PHP backend
        fetch('process.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(result => {
            console.log('Backend response:', result);
            if (result.success) {
                addLogEntry(new Date().toTimeString().split(' ')[0], 'System', 'Alert logged to backend');
            }
        })
        .catch(error => {
            console.error('Error sending alert:', error);
            addLogEntry(new Date().toTimeString().split(' ')[0], 'System', 'Backend connection failed');
        });
    }
    
    function addLogEntry(time, service, message, hospitalType) {
        if (!alertLogContainer) return;
        
        const logEntry = document.createElement('div');
        logEntry.className = 'log-entry';
        
        // Add hospital type indicator if present
        let hospitalIndicator = '';
        if (hospitalType) {
            hospitalIndicator = `<span class="hospital-indicator ${hospitalType}">${hospitalType.toUpperCase()}</span>`;
        }
        
        logEntry.innerHTML = `
            <span class="log-time">${time}</span>
            <span class="log-service">${service} ${hospitalIndicator}</span>
            <span class="log-message">${message}</span>
        `;
        
        // Add to beginning of log container
        alertLogContainer.insertBefore(logEntry, alertLogContainer.firstChild);
        
        // Keep only last 10 logs visible
        if (alertLogContainer.children.length > 10) {
            alertLogContainer.removeChild(alertLogContainer.lastChild);
        }
        
        // Save to localStorage
        alertLogs.unshift({time, service, message, hospitalType});
        saveLogsToStorage();
    }
    
    function logAccident(data) {
        const log = {
            id: Date.now(),
            ...data,
            loggedAt: new Date().toISOString()
        };
        
        // Save to localStorage
        const accidents = JSON.parse(localStorage.getItem('accidentLogs') || '[]');
        accidents.unshift(log);
        localStorage.setItem('accidentLogs', JSON.stringify(accidents));
    }
    
    function loadLogsFromStorage() {
        // Load alert logs
        const savedLogs = JSON.parse(localStorage.getItem('alertLogs') || '[]');
        alertLogs = savedLogs.slice(0, 10);
        
        // Display loaded logs
        if (alertLogContainer) {
            alertLogContainer.innerHTML = '';
            alertLogs.forEach(log => {
                const logEntry = document.createElement('div');
                logEntry.className = 'log-entry';
                
                let hospitalIndicator = '';
                if (log.hospitalType) {
                    hospitalIndicator = `<span class="hospital-indicator ${log.hospitalType}">${log.hospitalType.toUpperCase()}</span>`;
                }
                
                logEntry.innerHTML = `
                    <span class="log-time">${log.time}</span>
                    <span class="log-service">${log.service} ${hospitalIndicator}</span>
                    <span class="log-message">${log.message}</span>
                `;
                alertLogContainer.appendChild(logEntry);
            });
        }
        
        // Load accident count
        accidentCount = JSON.parse(localStorage.getItem('accidentCount') || '0');
    }
    
    function saveLogsToStorage() {
        localStorage.setItem('alertLogs', JSON.stringify(alertLogs.slice(0, 50)));
        localStorage.setItem('accidentCount', accidentCount);
    }
    
    function updateAlertCount() {
        console.log(`Total accidents detected: ${accidentCount}`);
    }
    
    function triggerManualDetection() {
        if (!isSystemActive) {
            showNotification('System is inactive. Please reset system.', 'error');
            return;
        }
        
        showNotification('Manual detection triggered. Scanning for accidents...', 'info');
        
        // Simulate scanning delay
        setTimeout(() => {
            const severities = ['minor', 'serious', 'critical'];
            const randomSeverity = severities[Math.floor(Math.random() * severities.length)];
            simulateAccident(randomSeverity);
        }, 2000);
    }
    
    // RESET SYSTEM FUNCTION - WORKING
    function resetSystem() {
        console.log('resetSystem() function called');
        
        if (confirm('Are you sure you want to reset the system? All current data will be cleared.')) {
            isSystemActive = false;
            
            // Reset all displays
            if (accidentStatusEl) {
                accidentStatusEl.textContent = 'No Accident Detected';
                accidentStatusEl.style.color = '#27ae60';
                accidentStatusEl.className = 'status-value';
                accidentStatusEl.style.animation = 'none';
            }
            
            if (policeStatusEl) policeStatusEl.textContent = 'Standby';
            if (hospitalStatusEl) hospitalStatusEl.textContent = 'Standby';
            
            // Reset hospital type display
            if (hospitalTypeEl) {
                hospitalTypeEl.textContent = 'No hospital assigned';
                hospitalTypeEl.className = 'hospital-type-value';
            }
            if (hospitalTypeDetailEl) {
                hospitalTypeDetailEl.textContent = 'None';
                hospitalTypeDetailEl.className = '';
            }
            if (hospitalTypeBoxEl) hospitalTypeBoxEl.style.display = 'none';
            
            if (monitoringStatusEl) {
                monitoringStatusEl.textContent = 'WAITING';
                monitoringStatusEl.style.color = '#0984e3';
            }
            if (policeMonitorEl) policeMonitorEl.textContent = 'Not Notified';
            if (hospitalMonitorEl) hospitalMonitorEl.textContent = 'Not Notified';
            if (severityLevelEl) severityLevelEl.textContent = 'None';
            if (weatherConditionEl) weatherConditionEl.textContent = 'Monitoring...';
            
            // Reset auto detection system
            isAutoDetectionActive = true;
            autoDetectionCount = 29;
            lastAutoDetectionTime = "10:13:54 PM";
            updateAutoDetectionDisplay();
            
            if (autoSystemStatusEl) {
                autoSystemStatusEl.textContent = 'ACTIVE';
                autoSystemStatusEl.classList.remove('inactive');
                autoSystemStatusEl.classList.add('active');
            }
            
            // Reset sensors
            if (accelValueEl) {
                accelValueEl.textContent = 'Detecting G-forces';
                accelValueEl.classList.remove('alert');
            }
            if (gpsValueEl) {
                gpsValueEl.textContent = 'Tracking location';
                gpsValueEl.classList.remove('alert');
            }
            if (soundValueEl) {
                soundValueEl.textContent = 'Monitoring impact sounds';
                soundValueEl.classList.remove('alert');
            }
            if (cameraValueEl) {
                cameraValueEl.textContent = 'Visual analysis';
                cameraValueEl.classList.remove('alert');
            }
            
            // Clear logs and add initial ones
            if (alertLogContainer) {
                alertLogContainer.innerHTML = '';
                const initialLogs = [
                    {time: '15:44:44', service: 'Police', message: 'Alert sent for serious accident', hospitalType: null},
                    {time: '15:44:45', service: 'Hospital', message: 'City General Hospital emergency team dispatched', hospitalType: 'big'}
                ];
                
                initialLogs.forEach(log => {
                    const logEntry = document.createElement('div');
                    logEntry.className = 'log-entry';
                    
                    let hospitalIndicator = '';
                    if (log.hospitalType) {
                        hospitalIndicator = `<span class="hospital-indicator ${log.hospitalType}">${log.hospitalType.toUpperCase()}</span>`;
                    }
                    
                    logEntry.innerHTML = `
                        <span class="log-time">${log.time}</span>
                        <span class="log-service">${log.service} ${hospitalIndicator}</span>
                        <span class="log-message">${log.message}</span>
                    `;
                    alertLogContainer.appendChild(logEntry);
                });
            }
            
            alertLogs = [];
            localStorage.removeItem('alertLogs');
            localStorage.removeItem('accidentLogs');
            
            // Restart auto detection
            if (isAutoDetectionActive) {
                startAutoDetectionSimulation();
            }
            
            // Add default log entry
            addLogEntry(new Date().toTimeString().split(' ')[0], 'System', 'System reset completed');
            
            showNotification('✅ System has been reset to initial state.', 'success');
            
            // Reactivate system
            setTimeout(() => {
                isSystemActive = true;
                showNotification('System reactivated. Ready for detection.', 'success');
            }, 3000);
        }
    }
    
    // REFRESH DATA FUNCTION - WORKING
    function refreshData() {
        console.log('refreshData() function called');
        
        // Simulate data refresh
        showNotification('🔄 Refreshing sensor data and system status...', 'info');
        
        // Update weather
        const weatherConditions = ['Clear', 'Cloudy', 'Rainy', 'Foggy', 'Windy'];
        const randomWeather = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
        const temp = Math.floor(Math.random() * 15) + 20;
        if (weatherConditionEl) weatherConditionEl.textContent = `${randomWeather}, ${temp}°C`;
        
        // Update time
        updateCurrentTime();
        
        // Update sensor data
        if (isAutoDetectionActive) {
            if (accelValueEl) {
                const gForces = ['1.2g', '1.5g', '0.8g', '1.1g'];
                accelValueEl.textContent = gForces[Math.floor(Math.random() * gForces.length)];
            }
            if (gpsValueEl) {
                const gpsStatus = ['Tracking location', 'GPS active', 'Location locked'];
                gpsValueEl.textContent = gpsStatus[Math.floor(Math.random() * gpsStatus.length)];
            }
            if (soundValueEl) {
                const soundLevels = ['35dB', '42dB', '28dB', '31dB'];
                soundValueEl.textContent = 'Sound level: ' + soundLevels[Math.floor(Math.random() * soundLevels.length)];
            }
            if (cameraValueEl) {
                const cameraStatus = ['Visual analysis', 'AI processing', 'Camera ready'];
                cameraValueEl.textContent = cameraStatus[Math.floor(Math.random() * cameraStatus.length)];
            }
        }
        
        // Add log entry
        addLogEntry(new Date().toTimeString().split(' ')[0], 'System', 'Data refresh completed');
        
        setTimeout(() => {
            showNotification('✅ System data refreshed successfully.', 'success');
        }, 1000);
    }
    
    // VIEW ALL LOGS FUNCTION - WORKING
    function viewAllLogs() {
        console.log('viewAllLogs() function called');
        
        showNotification('📋 Opening complete log history...', 'info');
        
        // Get all logs
        const allAccidents = JSON.parse(localStorage.getItem('accidentLogs') || '[]');
        const allAlerts = JSON.parse(localStorage.getItem('alertLogs') || '[]');
        
        console.log('All Accident Logs:', allAccidents);
        console.log('All Alert Logs:', allAlerts);
        
        // Create simple alert with log info
        const totalAccidents = allAccidents.length;
        const totalAlerts = allAlerts.length;
        
        const logMessage = `📊 LOGS SUMMARY:\n\n` +
                          `Total Accidents: ${totalAccidents}\n` +
                          `Total Alerts: ${totalAlerts}\n\n` +
                          `Check browser console for detailed logs.\n` +
                          `(Press F12 → Console tab)`;
        
        alert(logMessage);
        
        // Show notification
        setTimeout(() => {
            showNotification(`✅ Loaded ${totalAccidents} accidents and ${totalAlerts} alerts`, 'success');
        }, 500);
    }
    
    function showNotification(message, type) {
        if (!toast || !toastMessage) return;
        
        toastMessage.textContent = message;
        
        // Set color based on type
        switch(type) {
            case 'success':
                toast.style.background = 'linear-gradient(135deg, #27ae60, #219653)';
                break;
            case 'warning':
                toast.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
                break;
            case 'error':
                toast.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
                break;
            case 'info':
                toast.style.background = 'linear-gradient(135deg, #3498db, #2980b9)';
                break;
        }
        
        // Show toast
        toast.style.display = 'block';
        
        // Auto hide after 5 seconds
        setTimeout(() => {
            if (toast) {
                toast.style.display = 'none';
            }
        }, 5000);
    }
    
    function getCurrentTimeFormatted() {
        const now = new Date();
        return now.toLocaleTimeString('en-US', { 
            hour12: true, 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit' 
        });
    }
    
    // Debug function
    function debugButtons() {
        console.log('=== BUTTON STATUS ===');
        console.log('Reset button:', document.getElementById('reset-system') ? 'FOUND ✓' : 'MISSING ✗');
        console.log('Refresh button:', document.getElementById('refresh-data') ? 'FOUND ✓' : 'MISSING ✗');
        console.log('View Logs button:', document.getElementById('view-logs') ? 'FOUND ✓' : 'MISSING ✗');
        console.log('Auto Start button:', document.getElementById('start-auto-detection') ? 'FOUND ✓' : 'MISSING ✗');
        console.log('Auto Stop button:', document.getElementById('stop-auto-detection') ? 'FOUND ✓' : 'MISSING ✗');
        console.log('Auto Test button:', document.getElementById('test-auto-system') ? 'FOUND ✓' : 'MISSING ✗');
        console.log('=== END DEBUG ===');
    }
    
    // Run debug
    setTimeout(debugButtons, 2000);
});
// VOICE COMMAND SYSTEM - Add with other variables
let isListening = false;
let recognition = null;

// VOICE COMMAND DOM ELEMENTS - Add after other DOM elements
const voiceCommandBtn = document.getElementById('voice-command-btn');
const voiceStatusEl = document.getElementById('voice-status');

// Initialize voice recognition
function initVoiceCommands() {
    console.log('Initializing voice commands...');
    
    // Check if browser supports speech recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';
        
        // Setup event listeners
        setupVoiceRecognition();
        
        // Setup voice button
        if (voiceCommandBtn) {
            voiceCommandBtn.addEventListener('click', toggleVoiceRecognition);
        }
        
        console.log('Voice commands initialized');
    } else {
        console.warn('Speech recognition not supported');
        if (voiceStatusEl) {
            voiceStatusEl.textContent = 'Voice not supported';
            voiceStatusEl.style.color = '#ff4444';
        }
        if (voiceCommandBtn) {
            voiceCommandBtn.disabled = true;
            voiceCommandBtn.innerHTML = '<i class="fas fa-microphone-slash"></i><span>Voice Not Supported</span>';
        }
    }
}

function setupVoiceRecognition() {
    if (!recognition) return;
    
    recognition.onstart = function() {
        console.log('Voice recognition started');
        isListening = true;
        if (voiceCommandBtn) {
            voiceCommandBtn.classList.add('listening');
            voiceCommandBtn.innerHTML = '<i class="fas fa-microphone-alt"></i><span>Listening...</span>';
        }
        if (voiceStatusEl) {
            voiceStatusEl.textContent = 'Listening... Speak now';
            voiceStatusEl.style.color = '#00ff00';
        }
        showNotification('🎤 Listening... Speak your command', 'info');
    };
    
    recognition.onresult = function(event) {
        const transcript = event.results[0][0].transcript.toLowerCase();
        console.log('Voice command:', transcript);
        
        if (voiceStatusEl) {
            voiceStatusEl.textContent = `Heard: "${transcript}"`;
            voiceStatusEl.style.color = '#00d4ff';
        }
        
        // Process voice command
        processVoiceCommand(transcript);
    };
    
    recognition.onerror = function(event) {
        console.error('Voice recognition error:', event.error);
        isListening = false;
        
        if (voiceCommandBtn) {
            voiceCommandBtn.classList.remove('listening');
            voiceCommandBtn.innerHTML = '<i class="fas fa-microphone"></i><span>Voice Command</span>';
        }
        
        if (voiceStatusEl) {
            voiceStatusEl.textContent = 'Error: ' + event.error;
            voiceStatusEl.style.color = '#ff4444';
        }
        
        showNotification('❌ Voice command error', 'error');
        
        // Restart listening on certain errors
        if (event.error === 'no-speech' || event.error === 'audio-capture') {
            setTimeout(() => {
                if (voiceStatusEl) {
                    voiceStatusEl.textContent = 'Click to speak';
                    voiceStatusEl.style.color = 'white';
                }
            }, 2000);
        }
    };
    
    recognition.onend = function() {
        console.log('Voice recognition ended');
        isListening = false;
        
        if (voiceCommandBtn) {
            voiceCommandBtn.classList.remove('listening');
            voiceCommandBtn.innerHTML = '<i class="fas fa-microphone"></i><span>Voice Command</span>';
        }
        
        if (voiceStatusEl && voiceStatusEl.textContent !== 'Error: ' + 'no-speech') {
            setTimeout(() => {
                if (voiceStatusEl) {
                    voiceStatusEl.textContent = 'Click to speak';
                    voiceStatusEl.style.color = 'white';
                }
            }, 3000);
        }
    };
}

function toggleVoiceRecognition() {
    if (!recognition) return;
    
    if (isListening) {
        recognition.stop();
    } else {
        try {
            recognition.start();
        } catch (error) {
            console.error('Error starting recognition:', error);
            if (voiceStatusEl) {
                voiceStatusEl.textContent = 'Error starting microphone';
                voiceStatusEl.style.color = '#ff4444';
            }
        }
    }
}

function processVoiceCommand(command) {
    console.log('Processing voice command:', command);
    
    // Normalize command
    const normalizedCommand = command.toLowerCase().trim();
    
    // Define command patterns
    const commands = {
        // Simulation commands
        'simulate minor accident': () => simulateAccident('minor'),
        'simulate serious accident': () => simulateAccident('serious'),
        'simulate critical accident': () => simulateAccident('critical'),
        'simulate random accident': () => generateRandomAccident(),
        'manual detection': () => triggerManualDetection(),
        
        // Auto detection commands
        'start auto detection': () => {
            if (startAutoBtn && !isAutoDetectionActive) {
                startAutoBtn.click();
            }
        },
        'stop auto detection': () => {
            if (stopAutoBtn && isAutoDetectionActive) {
                stopAutoBtn.click();
            }
        },
        'test auto system': () => {
            if (testAutoBtn && isAutoDetectionActive) {
                testAutoBtn.click();
            }
        },
        
        // System control commands
        'reset system': () => {
            if (resetSystemBtn) resetSystemBtn.click();
        },
        'refresh data': () => {
            if (refreshDataBtn) refreshDataBtn.click();
        },
        'view logs': () => {
            if (viewLogsBtn) viewLogsBtn.click();
        },
        
        // Quick commands
        'help': () => showVoiceHelp(),
        'status': () => showSystemStatus(),
        'emergency': () => simulateAccident('critical'),
        'accident': () => generateRandomAccident(),
    };
    
    // Check for partial matches
    let matchedCommand = null;
    let matchedAction = null;
    
    for (const [cmd, action] of Object.entries(commands)) {
        if (normalizedCommand.includes(cmd) || 
            cmd.includes(normalizedCommand) ||
            normalizedCommand.split(' ').some(word => cmd.includes(word))) {
            matchedCommand = cmd;
            matchedAction = action;
            break;
        }
    }
    
    // Also check for keyword triggers
    if (!matchedCommand) {
        const keywords = {
            'minor': () => simulateAccident('minor'),
            'serious': () => simulateAccident('serious'),
            'critical': () => simulateAccident('critical'),
            'random': () => generateRandomAccident(),
            'start': () => startAutoBtn?.click(),
            'stop': () => stopAutoBtn?.click(),
            'test': () => testAutoBtn?.click(),
            'reset': () => resetSystemBtn?.click(),
            'refresh': () => refreshDataBtn?.click(),
            'logs': () => viewLogsBtn?.click(),
            'emergency': () => simulateAccident('critical'),
            'help': () => showVoiceHelp(),
        };
        
        for (const [keyword, action] of Object.entries(keywords)) {
            if (normalizedCommand.includes(keyword)) {
                matchedCommand = keyword;
                matchedAction = action;
                break;
            }
        }
    }
    
    // Execute matched command
    if (matchedAction) {
        console.log(`Executing voice command: ${matchedCommand}`);
        showNotification(`✅ Executing: ${matchedCommand}`, 'success');
        
        // Execute after a short delay
        setTimeout(() => {
            try {
                matchedAction();
            } catch (error) {
                console.error('Error executing voice command:', error);
                showNotification('❌ Error executing command', 'error');
            }
        }, 500);
    } else {
        console.log('No matching command found');
        showNotification(`❓ Unknown command: "${command}"`, 'info');
        
        // Show help for unknown commands
        setTimeout(() => {
            showVoiceHelp();
        }, 1000);
    }
}

function showVoiceHelp() {
    const helpMessage = `
    🎤 VOICE COMMANDS AVAILABLE:
    
    📊 SIMULATION:
    • "Simulate minor accident"
    • "Simulate serious accident" 
    • "Simulate critical accident"
    • "Simulate random accident"
    • "Manual detection"
    
    🤖 AUTO DETECTION:
    • "Start auto detection"
    • "Stop auto detection"
    • "Test auto system"
    
    ⚙️ SYSTEM CONTROLS:
    • "Reset system"
    • "Refresh data"
    • "View logs"
    
    🚨 QUICK COMMANDS:
    • "Emergency" - Critical accident
    • "Accident" - Random accident
    • "Status" - System status
    • "Help" - This help
    
    Try saying any of these commands!
    `;
    
    alert(helpMessage);
    showNotification('📋 Voice help displayed', 'info');
}

function showSystemStatus() {
    const statusMessage = `
    📊 SYSTEM STATUS:
    
    Main System: ${isSystemActive ? 'ACTIVE ✅' : 'INACTIVE ⛔'}
    Auto Detection: ${isAutoDetectionActive ? 'ACTIVE ✅' : 'INACTIVE ⛔'}
    Auto Detections: A${autoDetectionCount}
    Last Detection: ${lastAutoDetectionTime}
    
    SENSORS:
    • Accelerometer: ${accelValueEl?.textContent || 'N/A'}
    • GPS Module: ${gpsValueEl?.textContent || 'N/A'}
    • Sound Sensor: ${soundValueEl?.textContent || 'N/A'}
    • Camera AI: ${cameraValueEl?.textContent || 'N/A'}
    
    SYSTEM READY FOR COMMANDS ✅
    `;
    
    alert(statusMessage);
    showNotification('📊 System status displayed', 'info');
}

// Add voice command initialization to initSystem function
function initSystem() {
    console.log('Initializing system...');
    
    // Set initial time
    updateCurrentTime();
    setInterval(updateCurrentTime, 1000);
    
    // Load existing logs from localStorage
    loadLogsFromStorage();
    
    // Set up all event listeners
    setupAllEventListeners();
    
    // Initialize auto detection system
    initAutoDetectionSystem();
    
    // Initialize voice commands
    initVoiceCommands();
    
    // Show initial system notification
    setTimeout(() => {
        showNotification('🚨 Automatic Accident Detection System Activated', 'success');
        showNotification('🎤 Voice commands ready! Say "Help" for commands', 'info');
    }, 1000);
    
    console.log('System initialization complete');
}

// Add voice command examples for testing
function testVoiceCommands() {
    console.log('Available voice command examples:');
    console.log('1. "Simulate minor accident"');
    console.log('2. "Start auto detection"');
    console.log('3. "Reset system"');
    console.log('4. "Help"');
    console.log('5. "Emergency"');
}

// Call test function
setTimeout(testVoiceCommands, 3000);
// VOICE ANNOUNCEMENT SYSTEM
let speechSynthesis = window.speechSynthesis;
let isVoiceEnabled = true;

function initVoiceAnnouncements() {
    console.log("Initializing voice announcements...");
    
    // Check if speech synthesis is supported
    if (!speechSynthesis) {
        console.warn("Speech synthesis not supported");
        isVoiceEnabled = false;
        return;
    }
    
    // Test voice support
    setTimeout(() => {
        const testUtterance = new SpeechSynthesisUtterance("");
        speechSynthesis.speak(testUtterance);
        speechSynthesis.cancel(); // Cancel test
    }, 1000);
    
    console.log("Voice announcements ready");
}

function announceAccident(severity, location) {
    if (!isVoiceEnabled || !speechSynthesis) return;
    
    // Cancel any ongoing speech
    speechSynthesis.cancel();
    
    // Create announcement message
    let message = "";
    
    switch(severity) {
        case 'minor':
            message = `Minor accident detected at ${location}. Alerting local clinic.`;
            break;
        case 'serious':
            message = `Serious accident detected at ${location}. Alerting City General Hospital and Police. Emergency services dispatched.`;
            break;
        case 'critical':
            message = `CRITICAL ACCIDENT DETECTED! Life-threatening situation at ${location}. Trauma center alerted. All emergency services mobilized.`;
            break;
        default:
            message = `Accident detected at ${location}. Emergency services notified.`;
    }
    
    // Create speech utterance
    const utterance = new SpeechSynthesisUtterance(message);
    
    // Configure voice settings
    utterance.rate = 1.0; // Normal speed
    utterance.pitch = 1.0; // Normal pitch
    utterance.volume = 1.0; // Maximum volume
    
    // Get available voices and select a good one
    const voices = speechSynthesis.getVoices();
    const englishVoice = voices.find(voice => 
        voice.lang.includes('en') && !voice.name.includes('Google')
    );
    
    if (englishVoice) {
        utterance.voice = englishVoice;
    }
    
    // Speak the announcement
    speechSynthesis.speak(utterance);
    
    console.log("Voice announcement:", message);
    
    // Add visual notification
    showNotification(`🔊 ${message}`, 'info');
}

function announceAutoDetection() {
    if (!isVoiceEnabled) return;
    
    const message = "Automatic accident detection system activated. Monitoring sensors for impacts.";
    
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.rate = 0.9;
    
    speechSynthesis.speak(utterance);
    console.log("Auto detection announcement");
}

function announceSystemStatus() {
    if (!isVoiceEnabled) return;
    
    const message = `System status: ${isAutoDetectionActive ? 'Auto detection active' : 'Auto detection inactive'}. 
                     Total detections: ${autoDetectionCount}. Last detection at ${lastAutoDetectionTime}.`;
    
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.rate = 1.0;
    
    speechSynthesis.speak(utterance);
}

function announceEmergencyAlert(service) {
    if (!isVoiceEnabled) return;
    
    const messages = {
        'police': "Police department notified. Patrol units dispatched to location.",
        'hospital': "Hospital emergency team alerted. Ambulance en route.",
        'fire': "Fire and rescue services notified. Emergency response initiated.",
        'all': "All emergency services alerted. Full response activated."
    };
    
    const message = messages[service] || "Emergency services notified.";
    const utterance = new SpeechSynthesisUtterance(message);
    
    speechSynthesis.speak(utterance);
}

// Update your existing functions to include voice announcements

function simulateAccident(severity) {
    if (!isSystemActive) return;
    
    currentStatus = severity;
    accidentCount++;
    
    // Generate accident data
    const accidentData = generateAccidentData(severity);
    
    // VOICE ANNOUNCEMENT - Add this line
    announceAccident(severity, accidentData.location);
    
    // Update left panel
    updateDetectionPanel(accidentData);
    
    // Update right panel
    updateMonitoringPanel(accidentData);
    
    // Trigger emergency alerts
    triggerEmergencyAlerts(accidentData);
    
    // Log the accident
    logAccident(accidentData);
    
    // Show notification
    showNotification(`🚨 ${severity.toUpperCase()} ACCIDENT DETECTED! Emergency services alerted.`, 'warning');
}

function simulateAutoAccidentDetection() {
    console.log('Simulating auto accident detection...');
    
    // Only simulate if system is active
    if (!isAutoDetectionActive) return;
    
    // Generate random accident severity
    const rand = Math.random();
    let severity;
    if (rand < 0.7) severity = 'minor';
    else if (rand < 0.9) severity = 'serious';
    else severity = 'critical';
    
    console.log('Auto detecting:', severity, 'accident');
    
    // Update detection count and time
    autoDetectionCount++;
    lastAutoDetectionTime = getCurrentTimeFormatted();
    
    // Update display
    updateAutoDetectionDisplay();
    
    // Update sensor values to show detection
    updateSensorsForDetection();
    
    // Add to log
    const timeStr = new Date().toTimeString().split(' ')[0];
    addLogEntry(timeStr, 'Auto Detect', `${severity.toUpperCase()} accident detected`);
    
    // VOICE ANNOUNCEMENT - Add this line
    const locations = ["Main Highway", "Downtown Crossing", "Bridge Approach", "Industrial Area", "Residential District"];
    const randomLocation = locations[Math.floor(Math.random() * locations.length)];
    announceAccident(severity, randomLocation);
    
    // Show notification
    showNotification(`🤖 Auto Detection: ${severity.toUpperCase()} accident detected`, 'warning');
    
    // Simulate the actual accident after a short delay
    setTimeout(() => {
        simulateAccident(severity);
    }, 1000);
}

function triggerEmergencyAlerts(data) {
    // VOICE ANNOUNCEMENT for emergency services
    setTimeout(() => {
        announceEmergencyAlert('police');
    }, 1000);
    
    setTimeout(() => {
        announceEmergencyAlert('hospital');
    }, 2000);
    
    if (data.severity === 'critical') {
        setTimeout(() => {
            announceEmergencyAlert('all');
        }, 3000);
    }
    
    // Simulate backend API call to PHP
    sendAlertToBackend(data);
    
    // Add to alert log
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    
    // Police alert log
    addLogEntry(timeStr, 'Police', `Alert sent for ${data.severity} accident`);
    
    // Hospital alert log with type
    setTimeout(() => {
        let hospitalMsg = '';
        switch(data.severity) {
            case 'minor':
                hospitalMsg = `Local clinic alerted for minor accident at ${data.location}`;
                break;
            case 'serious':
                hospitalMsg = `City General Hospital emergency team dispatched to ${data.location}`;
                break;
            case 'critical':
                hospitalMsg = `Trauma center mobilized for critical accident at ${data.location}`;
                break;
        }
        addLogEntry(timeStr, 'Hospital', hospitalMsg, data.hospitalType);
    }, 500);
    
    // Update alert count in localStorage
    updateAlertCount();
}

// Update the auto detection buttons to include voice

function setupAutoDetectionListeners() {
    console.log('Setting up auto detection listeners...');
    
    // Start Auto Detection
    if (startAutoBtn) {
        startAutoBtn.addEventListener('click', function() {
            console.log('Start Auto Detection clicked');
            if (!isAutoDetectionActive) {
                isAutoDetectionActive = true;
                if (autoSystemStatusEl) {
                    autoSystemStatusEl.textContent = 'ACTIVE';
                    autoSystemStatusEl.classList.remove('inactive');
                    autoSystemStatusEl.classList.add('active');
                }
                startAutoDetectionSimulation();
                showNotification('🚀 Auto Detection System STARTED', 'success');
                addLogEntry(new Date().toTimeString().split(' ')[0], 'Auto System', 'Auto detection started');
                
                // VOICE ANNOUNCEMENT
                announceAutoDetection();
            } else {
                showNotification('Auto Detection is already active', 'info');
            }
            updateAutoDetectionDisplay();
        });
    }
    
    // Stop Auto Detection
    if (stopAutoBtn) {
        stopAutoBtn.addEventListener('click', function() {
            console.log('Stop Auto Detection clicked');
            if (isAutoDetectionActive) {
                isAutoDetectionActive = false;
                if (autoSystemStatusEl) {
                    autoSystemStatusEl.textContent = 'INACTIVE';
                    autoSystemStatusEl.classList.remove('active');
                    autoSystemStatusEl.classList.add('inactive');
                }
                stopAutoDetectionSimulation();
                showNotification('🛑 Auto Detection System STOPPED', 'warning');
                addLogEntry(new Date().toTimeString().split(' ')[0], 'Auto System', 'Auto detection stopped');
            } else {
                showNotification('Auto Detection is already stopped', 'info');
            }
            updateAutoDetectionDisplay();
        });
    }
    
    // Test Auto System
    if (testAutoBtn) {
        testAutoBtn.addEventListener('click', function() {
            console.log('Test Auto System clicked');
            if (!isAutoDetectionActive) {
                showNotification('Please start Auto Detection first', 'warning');
                return;
            }
            
            showNotification('🔧 Testing Auto Detection System...', 'info');
            
            // VOICE ANNOUNCEMENT for test
            if (isVoiceEnabled && speechSynthesis) {
                const testMsg = new SpeechSynthesisUtterance("Testing auto detection system. Simulating sensor check.");
                speechSynthesis.speak(testMsg);
            }
            
            // Simulate test sequence
            simulateTestSequence();
        });
    }
    
    console.log('Auto detection listeners setup complete');
}

// Update voice command handler to include voice responses

function handleVoiceCommand(command) {
    console.log('Processing command:', command);
    
    const cmd = command.toLowerCase();
    
    // Accident simulation commands
    if (cmd.includes('minor') || cmd.includes('small accident')) {
        // Voice response
        if (isVoiceEnabled) {
            const response = new SpeechSynthesisUtterance("Simulating minor accident. Alerting local clinic.");
            speechSynthesis.speak(response);
        }
        
        simulateAccident('minor');
        showNotification('✅ Executing: Minor Accident', 'success');
    }
    else if (cmd.includes('serious') || cmd.includes('medium accident')) {
        // Voice response
        if (isVoiceEnabled) {
            const response = new SpeechSynthesisUtterance("Simulating serious accident. Alerting City General Hospital.");
            speechSynthesis.speak(response);
        }
        
        simulateAccident('serious');
        showNotification('✅ Executing: Serious Accident', 'success');
    }
    else if (cmd.includes('critical') || cmd.includes('emergency') || cmd.includes('severe')) {
        // Voice response
        if (isVoiceEnabled) {
            const response = new SpeechSynthesisUtterance("CRITICAL ACCIDENT! Alerting all emergency services.");
            speechSynthesis.speak(response);
        }
        
        simulateAccident('critical');
        showNotification('✅ Executing: Critical Accident', 'success');
    }
    else if (cmd.includes('random') || cmd.includes('any accident')) {
        // Voice response
        if (isVoiceEnabled) {
            const response = new SpeechSynthesisUtterance("Generating random accident scenario.");
            speechSynthesis.speak(response);
        }
        
        generateRandomAccident();
        showNotification('✅ Executing: Random Accident', 'success');
    }
    
    // Auto detection commands
    else if (cmd.includes('start auto') || cmd.includes('start detection')) {
        if (startAutoBtn && !isAutoDetectionActive) {
            // Voice response
            if (isVoiceEnabled) {
                const response = new SpeechSynthesisUtterance("Starting automatic accident detection system.");
                speechSynthesis.speak(response);
            }
            
            startAutoBtn.click();
            showNotification('✅ Starting Auto Detection', 'success');
        }
    }
    else if (cmd.includes('stop auto') || cmd.includes('stop detection')) {
        if (stopAutoBtn && isAutoDetectionActive) {
            // Voice response
            if (isVoiceEnabled) {
                const response = new SpeechSynthesisUtterance("Stopping automatic detection system.");
                speechSynthesis.speak(response);
            }
            
            stopAutoBtn.click();
            showNotification('✅ Stopping Auto Detection', 'success');
        }
    }
    else if (cmd.includes('test auto') || cmd.includes('test system')) {
        if (testAutoBtn) {
            // Voice response already handled in button click
            testAutoBtn.click();
            showNotification('✅ Testing Auto System', 'success');
        }
    }
    
    // System controls
    else if (cmd.includes('reset') || cmd.includes('clear')) {
        if (resetSystemBtn) {
            // Voice response
            if (isVoiceEnabled) {
                const response = new SpeechSynthesisUtterance("Resetting system to initial state.");
                speechSynthesis.speak(response);
            }
            
            resetSystemBtn.click();
            showNotification('✅ Resetting System', 'success');
        }
    }
    else if (cmd.includes('refresh') || cmd.includes('update')) {
        if (refreshDataBtn) {
            // Voice response
            if (isVoiceEnabled) {
                const response = new SpeechSynthesisUtterance("Refreshing system data and sensor readings.");
                speechSynthesis.speak(response);
            }
            
            refreshDataBtn.click();
            showNotification('✅ Refreshing Data', 'success');
        }
    }
    else if (cmd.includes('view logs') || cmd.includes('show logs')) {
        if (viewLogsBtn) {
            // Voice response
            if (isVoiceEnabled) {
                const response = new SpeechSynthesisUtterance("Displaying system logs and accident history.");
                speechSynthesis.speak(response);
            }
            
            viewLogsBtn.click();
            showNotification('✅ Showing Logs', 'success');
        }
    }
    
    // Status command
    else if (cmd.includes('status') || cmd.includes('system status')) {
        announceSystemStatus();
        showNotification('🔊 Announcing system status', 'info');
    }
    
    // Help command
    else if (cmd.includes('help') || cmd.includes('commands')) {
        showVoiceHelp();
    }
    
    // Voice toggle command
    else if (cmd.includes('voice off') || cmd.includes('mute voice')) {
        isVoiceEnabled = false;
        showNotification('🔇 Voice announcements disabled', 'info');
    }
    else if (cmd.includes('voice on') || cmd.includes('enable voice')) {
        isVoiceEnabled = true;
        showNotification('🔊 Voice announcements enabled', 'info');
    }
    
    // Unknown command
    else {
        // Voice response for unknown command
        if (isVoiceEnabled) {
            const response = new SpeechSynthesisUtterance(`I didn't understand: ${command}. Say help for available commands.`);
            speechSynthesis.speak(response);
        }
        
        showNotification(`❓ Unknown command: "${command}"`, 'info');
    }
}

// Update your initSystem function to include voice announcements

function initSystem() {
    console.log('Initializing system...');
    
    // Set initial time
    updateCurrentTime();
    setInterval(updateCurrentTime, 1000);
    
    // Load existing logs from localStorage
    loadLogsFromStorage();
    
    // Set up all event listeners
    setupAllEventListeners();
    
    // Initialize auto detection system
    initAutoDetectionSystem();
    
    // Initialize voice commands
    initVoiceCommands();
    
    // Initialize voice announcements - ADD THIS LINE
    initVoiceAnnouncements();
    
    // Initial voice welcome
    setTimeout(() => {
        if (isVoiceEnabled && speechSynthesis) {
            const welcomeMsg = new SpeechSynthesisUtterance(
                "Automatic Accident Detection System activated. Voice commands and announcements enabled."
            );
            setTimeout(() => {
                speechSynthesis.speak(welcomeMsg);
            }, 1000);
        }
    }, 2000);
    
    console.log('System initialization complete');
}
