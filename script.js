let wakeHour = 6;
let wakeMinute = 30;
let isAm = true;

function adjustWakeHour(delta) {
    wakeHour += delta;
    if (wakeHour > 12) wakeHour = 1;
    if (wakeHour < 1) wakeHour = 12;
    document.getElementById('wakeHour').textContent = wakeHour;
}

function adjustWakeMinute(delta) {
    wakeMinute += delta;
    if (wakeMinute >= 60) wakeMinute = 0;
    if (wakeMinute < 0) wakeMinute = 45;
    document.getElementById('wakeMinute').textContent = wakeMinute.toString().padStart(2, '0');
}

function setAmPm(period) {
    isAm = period === 'AM';
    document.getElementById('amBtn').classList.toggle('active', isAm);
    document.getElementById('pmBtn').classList.toggle('active', !isAm);
}

function convertTo24Hour(hour, minute, isAm) {
    if (isAm) {
        if (hour === 12) hour = 0;
    } else {
        if (hour !== 12) hour += 12;
    }
    return { hour, minute };
}

function convertTo12Hour(hour, minute) {
    let period = 'AM';
    if (hour >= 12) {
        period = 'PM';
        if (hour > 12) hour -= 12;
    }
    if (hour === 0) hour = 12;
    return { hour, minute, period };
}

function formatTime(hour, minute, period) {
    return `${hour}:${minute.toString().padStart(2, '0')} ${period}`;
}

function subtractMinutes(hour, minute, minutesToSubtract) {
    let totalMinutes = hour * 60 + minute - minutesToSubtract;
    while (totalMinutes < 0) {
        totalMinutes += 24 * 60;
    }
    return {
        hour: Math.floor(totalMinutes / 60) % 24,
        minute: totalMinutes % 60
    };
}

function addMinutes(hour, minute, minutesToAdd) {
    let totalMinutes = hour * 60 + minute + minutesToAdd;
    return {
        hour: Math.floor(totalMinutes / 60) % 24,
        minute: totalMinutes % 60
    };
}

function calculateBedtime() {
    const { hour: wakeHour24, minute: wakeMinute24 } = convertTo24Hour(wakeHour, wakeMinute, isAm);
    const wakeTimeDisplay = formatTime(wakeHour, wakeMinute, isAm ? 'AM' : 'PM');
    
    document.getElementById('wakeTimeDisplay').textContent = wakeTimeDisplay;
    
    const sleepCycles = [6, 5, 4, 3, 2, 1];
    const cycleDuration = 90;
    const fallAsleepTime = 15;
    
    const bedtimeList = document.getElementById('bedtimeList');
    bedtimeList.innerHTML = '';
    
    sleepCycles.forEach(cycles => {
        const totalSleepTime = cycles * cycleDuration + fallAsleepTime;
        const bedtime = subtractMinutes(wakeHour24, wakeMinute24, totalSleepTime);
        const { hour: bedHour12, minute: bedMinute12, period: bedPeriod } = convertTo12Hour(bedtime.hour, bedtime.minute);
        
        const timeItem = document.createElement('div');
        timeItem.className = 'time-item';
        timeItem.textContent = formatTime(bedHour12, bedMinute12, bedPeriod);
        bedtimeList.appendChild(timeItem);
    });
    
    document.getElementById('bedtimeResult').classList.add('show');
}

function calculateWakeTime() {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    
    const sleepCycles = [6, 5, 4, 3, 2, 1];
    const cycleDuration = 90;
    const fallAsleepTime = 15;
    
    const waketimeList = document.getElementById('waketimeList');
    waketimeList.innerHTML = '';
    
    sleepCycles.forEach(cycles => {
        const totalSleepTime = cycles * cycleDuration + fallAsleepTime;
        const waketime = addMinutes(currentHour, currentMinute, totalSleepTime);
        const { hour: wakeHour12, minute: wakeMinute12, period: wakePeriod } = convertTo12Hour(waketime.hour, waketime.minute);
        
        const timeItem = document.createElement('div');
        timeItem.className = 'time-item';
        timeItem.textContent = formatTime(wakeHour12, wakeMinute12, wakePeriod);
        waketimeList.appendChild(timeItem);
    });
    
    document.getElementById('waketimeResult').classList.add('show');
}