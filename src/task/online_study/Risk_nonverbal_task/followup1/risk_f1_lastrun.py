#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
This experiment was created using PsychoPy3 Experiment Builder (v3.2.4),
    on Tue Sep 29 13:13:55 2020
If you publish work using this script the most relevant publication is:

    Peirce J, Gray JR, Simpson S, MacAskill M, Höchenberger R, Sogo H, Kastman E, Lindeløv JK. (2019) 
        PsychoPy2: Experiments in behavior made easy Behav Res 51: 195. 
        https://doi.org/10.3758/s13428-018-01193-y

"""

from __future__ import absolute_import, division

import psychopy
psychopy.useVersion('latest')


from psychopy import locale_setup
from psychopy import prefs
from psychopy import sound, gui, visual, core, data, event, logging, clock
from psychopy.constants import (NOT_STARTED, STARTED, PLAYING, PAUSED,
                                STOPPED, FINISHED, PRESSED, RELEASED, FOREVER)

import numpy as np  # whole numpy lib is available, prepend 'np.'
from numpy import (sin, cos, tan, log, log10, pi, average,
                   sqrt, std, deg2rad, rad2deg, linspace, asarray)
from numpy.random import random, randint, normal, shuffle
import os  # handy system and path functions
import sys  # to get file system encoding

from psychopy.hardware import keyboard

# Ensure that relative paths start from the same directory as this script
_thisDir = os.path.dirname(os.path.abspath(__file__))
os.chdir(_thisDir)

# Store info about the experiment session
psychopyVersion = '3.2.4'
expName = 'risk_f1'  # from the Builder filename that created this script
expInfo = {'participant': '', 'session': '001'}
dlg = gui.DlgFromDict(dictionary=expInfo, sortKeys=False, title=expName)
if dlg.OK == False:
    core.quit()  # user pressed cancel
expInfo['date'] = data.getDateStr()  # add a simple timestamp
expInfo['expName'] = expName
expInfo['psychopyVersion'] = psychopyVersion

# Data file name stem = absolute path + name; later add .psyexp, .csv, .log, etc
filename = _thisDir + os.sep + u'data/%s_%s_%s' % (expInfo['participant'], expName, expInfo['date'])

# An ExperimentHandler isn't essential but helps with data saving
thisExp = data.ExperimentHandler(name=expName, version='',
    extraInfo=expInfo, runtimeInfo=None,
    originPath='/Users/el2509/repos/risknv-online_followup1/risk_f1_lastrun.py',
    savePickle=True, saveWideText=True,
    dataFileName=filename)
# save a log file for detail verbose info
logFile = logging.LogFile(filename+'.log', level=logging.EXP)
logging.console.setLevel(logging.WARNING)  # this outputs to the screen, not a file

endExpNow = False  # flag for 'escape' or other condition => quit the exp
frameTolerance = 0.001  # how close to onset before 'same' frame

# Start Code - component code to be run before the window creation

# Setup the Window
win = visual.Window(
    size=[1440, 900], fullscr=True, screen=0, 
    winType='pyglet', allowGUI=False, allowStencil=False,
    monitor='testMonitor', color=[0,0,0], colorSpace='rgb',
    blendMode='avg', useFBO=True, 
    units='height')
# store frame rate of monitor if we can measure it
expInfo['frameRate'] = win.getActualFrameRate()
if expInfo['frameRate'] != None:
    frameDur = 1.0 / round(expInfo['frameRate'])
else:
    frameDur = 1.0 / 60.0  # could not measure, so guess

# create a default keyboard (e.g. to check for escape)
defaultKeyboard = keyboard.Keyboard()

# Initialize components for Routine "consent"
consentClock = core.Clock()
consent_img = visual.ImageStim(
    win=win,
    name='consent_img', 
    image='images/003-2015_onlineconsent_1.png', mask=None,
    ori=0, pos=(0, 0), size=(1.2, 0.8),
    color=[1,1,1], colorSpace='rgb', opacity=1,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=0.0)
consent_move = keyboard.Keyboard()
keypress_continue = visual.TextStim(win=win, name='keypress_continue',
    text='Press the spacebar to continue',
    font='Arial',
    pos=(0, -0.42), height=0.03, wrapWidth=None, ori=0, 
    color='white', colorSpace='rgb', opacity=1, 
    languageStyle='LTR',
    depth=-2.0);

# Initialize components for Routine "consent_2"
consent_2Clock = core.Clock()
consent_img_2 = visual.ImageStim(
    win=win,
    name='consent_img_2', 
    image='images/003-2015_onlineconsent_2.png', mask=None,
    ori=0, pos=(0, 0), size=(1.2, 0.65),
    color=[1,1,1], colorSpace='rgb', opacity=1,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=0.0)
consent_move_2 = keyboard.Keyboard()
keypress_continue_2 = visual.TextStim(win=win, name='keypress_continue_2',
    text='Press the spacebar to continue',
    font='Arial',
    pos=(0, -0.42), height=0.03, wrapWidth=None, ori=0, 
    color='white', colorSpace='rgb', opacity=1, 
    languageStyle='LTR',
    depth=-2.0);

# Initialize components for Routine "consent_3"
consent_3Clock = core.Clock()
consent_img_3 = visual.ImageStim(
    win=win,
    name='consent_img_3', 
    image='images/003-2015_onlineconsent_3.png', mask=None,
    ori=0, pos=(0, 0), size=(1.2, 0.75),
    color=[1,1,1], colorSpace='rgb', opacity=1,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=0.0)
consent_move_3 = keyboard.Keyboard()
keypress_continue_3 = visual.TextStim(win=win, name='keypress_continue_3',
    text='Press the spacebar to continue',
    font='Arial',
    pos=(0, -0.42), height=0.03, wrapWidth=None, ori=0, 
    color='white', colorSpace='rgb', opacity=1, 
    languageStyle='LTR',
    depth=-2.0);

# Initialize components for Routine "consent_agree"
consent_agreeClock = core.Clock()
consent_img_agree = visual.ImageStim(
    win=win,
    name='consent_img_agree', 
    image='sin', mask=None,
    ori=0, pos=(0, 0), size=(1.2, 0.65),
    color=[1,1,1], colorSpace='rgb', opacity=1,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=0.0)
consent_agreepress = keyboard.Keyboard()
keypress_agree = visual.TextStim(win=win, name='keypress_agree',
    text='Press the spacebar to agree to participate\nor \nPress the esc to exit',
    font='Arial',
    pos=(0, -0.42), height=0.03, wrapWidth=None, ori=0, 
    color='white', colorSpace='rgb', opacity=1, 
    languageStyle='LTR',
    depth=-2.0);

# Initialize components for Routine "email"
emailClock = core.Clock()
get_email = visual.TextStim(win=win, name='get_email',
    text='Please type in your preferred email to receive the Amazon Gift Card\nand \npress return when ready',
    font='Arial',
    pos=(0, 0.3), height=0.05, wrapWidth=None, ori=0, 
    color='white', colorSpace='rgb', opacity=1, 
    languageStyle='LTR',
    depth=0.0);
text = visual.TextStim(win=win, name='text',
    text=None,
    font='Arial',
    pos=(0, 0), height=0.05, wrapWidth=None, ori=0, 
    color='white', colorSpace='rgb', opacity=1, 
    languageStyle='LTR',
    depth=-1.0);

# Initialize components for Routine "instructions"
instructionsClock = core.Clock()
instruction = visual.TextStim(win=win, name='instruction',
    text='Welcome Everyone!\n\nYou should know that everyone here has been recruited in the same way. \nAlso there is no deception \ninvolved in this experiment. \nEverything that we tell you is true. \nThis is the standard practice in economics.\n\nPress the spacebar to continue.',
    font='Arial',
    pos=(0, 0), height=0.05, wrapWidth=None, ori=0, 
    color='white', colorSpace='rgb', opacity=1, 
    languageStyle='LTR',
    depth=0.0);
instr_key_resp = keyboard.Keyboard()

# Initialize components for Routine "instructions_continue"
instructions_continueClock = core.Clock()
instruction_continue = visual.TextStim(win=win, name='instruction_continue',
    text='We would like you to play the game \nand earn coins.\n\nIf you select the blue circle,\ncoins you earn are always the same.\nIf you select  the yellow circle,\ncoins you earn will vary.\nAfter selection, \npress white circle to collect coins.\n\nPress the spacebar to continue.',
    font='Arial',
    pos=(0, 0), height=0.05, wrapWidth=None, ori=0, 
    color='white', colorSpace='rgb', opacity=1, 
    languageStyle='LTR',
    depth=0.0);
instr_c_key_resp = keyboard.Keyboard()

# Initialize components for Routine "instructions_continue_2"
instructions_continue_2Clock = core.Clock()
instruction_continue_2 = visual.TextStim(win=win, name='instruction_continue_2',
    text='You will hear a sound \nin the beginning of each trial.\nPitch of this sound varies\nwith the number of coins.\nRhythm of this sound varies\nwith the chance to earn the coins.\nPlease make sure you are not muted.\n\nThis is a follow-up study, \nthe sound map might have changed.\nPress the spacebar to go through the training trials again. \nThe coins you earn will not be added to the total.',
    font='Arial',
    pos=(0, 0), height=0.05, wrapWidth=None, ori=0, 
    color='white', colorSpace='rgb', opacity=1, 
    languageStyle='LTR',
    depth=0.0);
instr_c2_key_resp = keyboard.Keyboard()

# Initialize components for Routine "training_choice_click"
training_choice_clickClock = core.Clock()
cross_2 = visual.ImageStim(
    win=win,
    name='cross_2', 
    image='images/fix.png', mask=None,
    ori=0, pos=(0, 0), size=(0.1, 0.1),
    color=[1,1,1], colorSpace='rgb', opacity=1,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=0.0)
cue_sound_2 = sound.Sound('A', secs=2, stereo=True, hamming=True,
    name='cue_sound_2')
cue_sound_2.setVolume(0.5)
# create sound component
# coin_drop = sound.Sound('sounds/coin_echo.wav')
# create clock component
clock  = core.Clock()

mouse_2 = event.Mouse(win=win)
x, y = [None, None]
mouse_2.mouseClock = core.Clock()
sure_2 = visual.ImageStim(
    win=win,
    name='sure_2', 
    image='images/surebet.png', mask=None,
    ori=0, pos=(-0.3, 0), size=(0.2, 0.2),
    color=[1,1,1], colorSpace='rgb', opacity=1,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=-4.0)
risk_2 = visual.ImageStim(
    win=win,
    name='risk_2', 
    image='images/riskbet.png', mask=None,
    ori=0, pos=(0.3, 0), size=(0.2, 0.2),
    color=[1,1,1], colorSpace='rgb', opacity=1,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=-5.0)
reward_2 = visual.ImageStim(
    win=win,
    name='reward_2', 
    image='images/rewardport.png', mask=None,
    ori=0, pos=(0, -0.3), size=(0.2, 0.2),
    color=[1,1,1], colorSpace='rgb', opacity=1,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=-6.0)
selector_risk_2 = visual.ImageStim(
    win=win,
    name='selector_risk_2', 
    image='images/selector.png', mask=None,
    ori=0, pos=(0.3, 0), size=(0.25, 0.25),
    color=[1,1,1], colorSpace='rgb', opacity=0,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=-7.0)
selector_sure_2 = visual.ImageStim(
    win=win,
    name='selector_sure_2', 
    image='images/selector.png', mask=None,
    ori=0, pos=(-0.3, 0), size=(0.25, 0.25),
    color=[1,1,1], colorSpace='rgb', opacity=0,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=-8.0)
selector_reward_2 = visual.ImageStim(
    win=win,
    name='selector_reward_2', 
    image='images/selector.png', mask=None,
    ori=0, pos=(0, -0.3), size=(0.25, 0.25),
    color=[1,1,1], colorSpace='rgb', opacity=0,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=-9.0)

# Initialize components for Routine "training_reward_screen"
training_reward_screenClock = core.Clock()
coin_r2 = visual.ImageStim(
    win=win,
    name='coin_r2', 
    image='sin', mask=None,
    ori=0, pos=(0.55, -0.1), size=1.0,
    color=[1,1,1], colorSpace='rgb', opacity=0,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=0.0)
coin_s2 = visual.ImageStim(
    win=win,
    name='coin_s2', 
    image='sin', mask=None,
    ori=0, pos=(0.55, -0.1), size=(0.05, 0.0355),
    color=[1,1,1], colorSpace='rgb', opacity=0,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=-1.0)
coin_bag_2 = visual.ImageStim(
    win=win,
    name='coin_bag_2', 
    image='images/coin_bag.png', mask=None,
    ori=0, pos=(0.55, -0.3), size=(0.15, 0.15),
    color=[1,1,1], colorSpace='rgb', opacity=0,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=-2.0)
sure_circle_2 = visual.ImageStim(
    win=win,
    name='sure_circle_2', 
    image='images/reward-circle.png', mask=None,
    ori=0, pos=(0, 0), size=(0.3, 0.3),
    color=[1,1,1], colorSpace='rgb', opacity=0,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=-3.0)
risk_circle_2 = visual.ImageStim(
    win=win,
    name='risk_circle_2', 
    image='sin', mask=None,
    ori=0, pos=(0, 0), size=(0.3, 0.3),
    color=[1,1,1], colorSpace='rgb', opacity=0,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=-4.0)
sure_sound_2 = sound.Sound('sounds/reward-3.wav', secs=-1, stereo=True, hamming=True,
    name='sure_sound_2')
sure_sound_2.setVolume(0)
risk_sound_2 = sound.Sound('A', secs=-1, stereo=True, hamming=True,
    name='risk_sound_2')
risk_sound_2.setVolume(0)

# Initialize components for Routine "instructions_aftertraining"
instructions_aftertrainingClock = core.Clock()
instruction_continue_3 = visual.TextStim(win=win, name='instruction_continue_3',
    text='The training is finished.\nAll coins you earn from now on \nwill be added to the total.\n \nPress the spacebar to start the game.',
    font='Arial',
    pos=(0, 0), height=0.05, wrapWidth=None, ori=0, 
    color='white', colorSpace='rgb', opacity=1, 
    languageStyle='LTR',
    depth=0.0);
instr_c3_atr_key_resp = keyboard.Keyboard()

# Initialize components for Routine "free_choice_click"
free_choice_clickClock = core.Clock()
cross = visual.ImageStim(
    win=win,
    name='cross', 
    image='images/fix.png', mask=None,
    ori=0, pos=(0, 0), size=(0.1, 0.1),
    color=[1,1,1], colorSpace='rgb', opacity=1,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=0.0)
cue_sound = sound.Sound('A', secs=2, stereo=True, hamming=True,
    name='cue_sound')
cue_sound.setVolume(0.5)
# total score reset
total = 0
# create sound component
# coin_drop = sound.Sound('sounds/coin_echo.wav')
# create clock component
clock  = core.Clock()

mouse = event.Mouse(win=win)
x, y = [None, None]
mouse.mouseClock = core.Clock()
sure = visual.ImageStim(
    win=win,
    name='sure', 
    image='images/surebet.png', mask=None,
    ori=0, pos=(-0.3, 0), size=(0.2, 0.2),
    color=[1,1,1], colorSpace='rgb', opacity=1,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=-4.0)
risk = visual.ImageStim(
    win=win,
    name='risk', 
    image='images/riskbet.png', mask=None,
    ori=0, pos=(0.3, 0), size=(0.2, 0.2),
    color=[1,1,1], colorSpace='rgb', opacity=1,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=-5.0)
reward = visual.ImageStim(
    win=win,
    name='reward', 
    image='images/rewardport.png', mask=None,
    ori=0, pos=(0, -0.3), size=(0.2, 0.2),
    color=[1,1,1], colorSpace='rgb', opacity=1,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=-6.0)
selector_risk = visual.ImageStim(
    win=win,
    name='selector_risk', 
    image='images/selector.png', mask=None,
    ori=0, pos=(0.3, 0), size=(0.25, 0.25),
    color=[1,1,1], colorSpace='rgb', opacity=0,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=-7.0)
selector_sure = visual.ImageStim(
    win=win,
    name='selector_sure', 
    image='images/selector.png', mask=None,
    ori=0, pos=(-0.3, 0), size=(0.25, 0.25),
    color=[1,1,1], colorSpace='rgb', opacity=0,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=-8.0)
selector_reward = visual.ImageStim(
    win=win,
    name='selector_reward', 
    image='images/selector.png', mask=None,
    ori=0, pos=(0, -0.3), size=(0.25, 0.25),
    color=[1,1,1], colorSpace='rgb', opacity=0,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=-9.0)

# Initialize components for Routine "reward_screen"
reward_screenClock = core.Clock()
coin_r = visual.ImageStim(
    win=win,
    name='coin_r', 
    image='sin', mask=None,
    ori=0, pos=(0.55, -0.1), size=1.0,
    color=[1,1,1], colorSpace='rgb', opacity=0,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=0.0)
coin_s = visual.ImageStim(
    win=win,
    name='coin_s', 
    image='sin', mask=None,
    ori=0, pos=(0.55, -0.1), size=(0.05, 0.0355),
    color=[1,1,1], colorSpace='rgb', opacity=0,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=-1.0)
coin_bag = visual.ImageStim(
    win=win,
    name='coin_bag', 
    image='images/coin_bag.png', mask=None,
    ori=0, pos=(0.55, -0.3), size=(0.15, 0.15),
    color=[1,1,1], colorSpace='rgb', opacity=0,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=-2.0)
sure_circle = visual.ImageStim(
    win=win,
    name='sure_circle', 
    image='images/reward-circle.png', mask=None,
    ori=0, pos=(0, 0), size=(0.3, 0.3),
    color=[1,1,1], colorSpace='rgb', opacity=0,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=-3.0)
risk_circle = visual.ImageStim(
    win=win,
    name='risk_circle', 
    image='sin', mask=None,
    ori=0, pos=(0, 0), size=(0.3, 0.3),
    color=[1,1,1], colorSpace='rgb', opacity=0,
    flipHoriz=False, flipVert=False,
    texRes=128, interpolate=True, depth=-4.0)
sure_sound = sound.Sound('sounds/reward-3.wav', secs=-1, stereo=True, hamming=True,
    name='sure_sound')
sure_sound.setVolume(0)
risk_sound = sound.Sound('A', secs=-1, stereo=True, hamming=True,
    name='risk_sound')
risk_sound.setVolume(0)

# Initialize components for Routine "total_score"
total_scoreClock = core.Clock()
totalScoretext = visual.TextStim(win=win, name='totalScoretext',
    text='default text',
    font='Arial',
    pos=(0, 0), height=0.07, wrapWidth=None, ori=0, 
    color='white', colorSpace='rgb', opacity=1, 
    languageStyle='LTR',
    depth=-1.0);

# Create some handy timers
globalClock = core.Clock()  # to track the time since experiment started
routineTimer = core.CountdownTimer()  # to track time remaining of each (non-slip) routine 

# ------Prepare to start Routine "consent"-------
# update component parameters for each repeat
consent_move.keys = []
consent_move.rt = []
# keep track of which components have finished
consentComponents = [consent_img, consent_move, keypress_continue]
for thisComponent in consentComponents:
    thisComponent.tStart = None
    thisComponent.tStop = None
    thisComponent.tStartRefresh = None
    thisComponent.tStopRefresh = None
    if hasattr(thisComponent, 'status'):
        thisComponent.status = NOT_STARTED
# reset timers
t = 0
_timeToFirstFrame = win.getFutureFlipTime(clock="now")
consentClock.reset(-_timeToFirstFrame)  # t0 is time of first possible flip
frameN = -1
continueRoutine = True

# -------Run Routine "consent"-------
while continueRoutine:
    # get current time
    t = consentClock.getTime()
    tThisFlip = win.getFutureFlipTime(clock=consentClock)
    tThisFlipGlobal = win.getFutureFlipTime(clock=None)
    frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
    # update/draw components on each frame
    
    # *consent_img* updates
    if consent_img.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
        # keep track of start time/frame for later
        consent_img.frameNStart = frameN  # exact frame index
        consent_img.tStart = t  # local t and not account for scr refresh
        consent_img.tStartRefresh = tThisFlipGlobal  # on global time
        win.timeOnFlip(consent_img, 'tStartRefresh')  # time at next scr refresh
        consent_img.setAutoDraw(True)
    
    # *consent_move* updates
    waitOnFlip = False
    if consent_move.status == NOT_STARTED and tThisFlip >= 0-frameTolerance:
        # keep track of start time/frame for later
        consent_move.frameNStart = frameN  # exact frame index
        consent_move.tStart = t  # local t and not account for scr refresh
        consent_move.tStartRefresh = tThisFlipGlobal  # on global time
        win.timeOnFlip(consent_move, 'tStartRefresh')  # time at next scr refresh
        consent_move.status = STARTED
        # keyboard checking is just starting
        waitOnFlip = True
        win.callOnFlip(consent_move.clock.reset)  # t=0 on next screen flip
        win.callOnFlip(consent_move.clearEvents, eventType='keyboard')  # clear events on next screen flip
    if consent_move.status == STARTED and not waitOnFlip:
        theseKeys = consent_move.getKeys(keyList=['space'], waitRelease=False)
        if len(theseKeys):
            theseKeys = theseKeys[0]  # at least one key was pressed
            
            # check for quit:
            if "escape" == theseKeys:
                endExpNow = True
            if consent_move.keys == []:  # then this was the first keypress
                consent_move.keys = theseKeys.name  # just the first key pressed
                consent_move.rt = theseKeys.rt
                # a response ends the routine
                continueRoutine = False
    
    # *keypress_continue* updates
    if keypress_continue.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
        # keep track of start time/frame for later
        keypress_continue.frameNStart = frameN  # exact frame index
        keypress_continue.tStart = t  # local t and not account for scr refresh
        keypress_continue.tStartRefresh = tThisFlipGlobal  # on global time
        win.timeOnFlip(keypress_continue, 'tStartRefresh')  # time at next scr refresh
        keypress_continue.setAutoDraw(True)
    
    # check for quit (typically the Esc key)
    if endExpNow or defaultKeyboard.getKeys(keyList=["escape"]):
        core.quit()
    
    # check if all components have finished
    if not continueRoutine:  # a component has requested a forced-end of Routine
        break
    continueRoutine = False  # will revert to True if at least one component still running
    for thisComponent in consentComponents:
        if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
            continueRoutine = True
            break  # at least one component has not yet finished
    
    # refresh the screen
    if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
        win.flip()

# -------Ending Routine "consent"-------
for thisComponent in consentComponents:
    if hasattr(thisComponent, "setAutoDraw"):
        thisComponent.setAutoDraw(False)
thisExp.addData('consent_img.started', consent_img.tStartRefresh)
thisExp.addData('consent_img.stopped', consent_img.tStopRefresh)
# check responses
if consent_move.keys in ['', [], None]:  # No response was made
    consent_move.keys = None
thisExp.addData('consent_move.keys',consent_move.keys)
if consent_move.keys != None:  # we had a response
    thisExp.addData('consent_move.rt', consent_move.rt)
thisExp.addData('consent_move.started', consent_move.tStartRefresh)
thisExp.addData('consent_move.stopped', consent_move.tStopRefresh)
thisExp.nextEntry()
thisExp.addData('keypress_continue.started', keypress_continue.tStartRefresh)
thisExp.addData('keypress_continue.stopped', keypress_continue.tStopRefresh)
# the Routine "consent" was not non-slip safe, so reset the non-slip timer
routineTimer.reset()

# ------Prepare to start Routine "consent_2"-------
# update component parameters for each repeat
consent_move_2.keys = []
consent_move_2.rt = []
# keep track of which components have finished
consent_2Components = [consent_img_2, consent_move_2, keypress_continue_2]
for thisComponent in consent_2Components:
    thisComponent.tStart = None
    thisComponent.tStop = None
    thisComponent.tStartRefresh = None
    thisComponent.tStopRefresh = None
    if hasattr(thisComponent, 'status'):
        thisComponent.status = NOT_STARTED
# reset timers
t = 0
_timeToFirstFrame = win.getFutureFlipTime(clock="now")
consent_2Clock.reset(-_timeToFirstFrame)  # t0 is time of first possible flip
frameN = -1
continueRoutine = True

# -------Run Routine "consent_2"-------
while continueRoutine:
    # get current time
    t = consent_2Clock.getTime()
    tThisFlip = win.getFutureFlipTime(clock=consent_2Clock)
    tThisFlipGlobal = win.getFutureFlipTime(clock=None)
    frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
    # update/draw components on each frame
    
    # *consent_img_2* updates
    if consent_img_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
        # keep track of start time/frame for later
        consent_img_2.frameNStart = frameN  # exact frame index
        consent_img_2.tStart = t  # local t and not account for scr refresh
        consent_img_2.tStartRefresh = tThisFlipGlobal  # on global time
        win.timeOnFlip(consent_img_2, 'tStartRefresh')  # time at next scr refresh
        consent_img_2.setAutoDraw(True)
    
    # *consent_move_2* updates
    waitOnFlip = False
    if consent_move_2.status == NOT_STARTED and tThisFlip >= 0-frameTolerance:
        # keep track of start time/frame for later
        consent_move_2.frameNStart = frameN  # exact frame index
        consent_move_2.tStart = t  # local t and not account for scr refresh
        consent_move_2.tStartRefresh = tThisFlipGlobal  # on global time
        win.timeOnFlip(consent_move_2, 'tStartRefresh')  # time at next scr refresh
        consent_move_2.status = STARTED
        # keyboard checking is just starting
        waitOnFlip = True
        win.callOnFlip(consent_move_2.clock.reset)  # t=0 on next screen flip
        win.callOnFlip(consent_move_2.clearEvents, eventType='keyboard')  # clear events on next screen flip
    if consent_move_2.status == STARTED and not waitOnFlip:
        theseKeys = consent_move_2.getKeys(keyList=['space'], waitRelease=False)
        if len(theseKeys):
            theseKeys = theseKeys[0]  # at least one key was pressed
            
            # check for quit:
            if "escape" == theseKeys:
                endExpNow = True
            if consent_move_2.keys == []:  # then this was the first keypress
                consent_move_2.keys = theseKeys.name  # just the first key pressed
                consent_move_2.rt = theseKeys.rt
                # a response ends the routine
                continueRoutine = False
    
    # *keypress_continue_2* updates
    if keypress_continue_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
        # keep track of start time/frame for later
        keypress_continue_2.frameNStart = frameN  # exact frame index
        keypress_continue_2.tStart = t  # local t and not account for scr refresh
        keypress_continue_2.tStartRefresh = tThisFlipGlobal  # on global time
        win.timeOnFlip(keypress_continue_2, 'tStartRefresh')  # time at next scr refresh
        keypress_continue_2.setAutoDraw(True)
    
    # check for quit (typically the Esc key)
    if endExpNow or defaultKeyboard.getKeys(keyList=["escape"]):
        core.quit()
    
    # check if all components have finished
    if not continueRoutine:  # a component has requested a forced-end of Routine
        break
    continueRoutine = False  # will revert to True if at least one component still running
    for thisComponent in consent_2Components:
        if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
            continueRoutine = True
            break  # at least one component has not yet finished
    
    # refresh the screen
    if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
        win.flip()

# -------Ending Routine "consent_2"-------
for thisComponent in consent_2Components:
    if hasattr(thisComponent, "setAutoDraw"):
        thisComponent.setAutoDraw(False)
thisExp.addData('consent_img_2.started', consent_img_2.tStartRefresh)
thisExp.addData('consent_img_2.stopped', consent_img_2.tStopRefresh)
# check responses
if consent_move_2.keys in ['', [], None]:  # No response was made
    consent_move_2.keys = None
thisExp.addData('consent_move_2.keys',consent_move_2.keys)
if consent_move_2.keys != None:  # we had a response
    thisExp.addData('consent_move_2.rt', consent_move_2.rt)
thisExp.addData('consent_move_2.started', consent_move_2.tStartRefresh)
thisExp.addData('consent_move_2.stopped', consent_move_2.tStopRefresh)
thisExp.nextEntry()
thisExp.addData('keypress_continue_2.started', keypress_continue_2.tStartRefresh)
thisExp.addData('keypress_continue_2.stopped', keypress_continue_2.tStopRefresh)
# the Routine "consent_2" was not non-slip safe, so reset the non-slip timer
routineTimer.reset()

# ------Prepare to start Routine "consent_3"-------
# update component parameters for each repeat
consent_move_3.keys = []
consent_move_3.rt = []
# keep track of which components have finished
consent_3Components = [consent_img_3, consent_move_3, keypress_continue_3]
for thisComponent in consent_3Components:
    thisComponent.tStart = None
    thisComponent.tStop = None
    thisComponent.tStartRefresh = None
    thisComponent.tStopRefresh = None
    if hasattr(thisComponent, 'status'):
        thisComponent.status = NOT_STARTED
# reset timers
t = 0
_timeToFirstFrame = win.getFutureFlipTime(clock="now")
consent_3Clock.reset(-_timeToFirstFrame)  # t0 is time of first possible flip
frameN = -1
continueRoutine = True

# -------Run Routine "consent_3"-------
while continueRoutine:
    # get current time
    t = consent_3Clock.getTime()
    tThisFlip = win.getFutureFlipTime(clock=consent_3Clock)
    tThisFlipGlobal = win.getFutureFlipTime(clock=None)
    frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
    # update/draw components on each frame
    
    # *consent_img_3* updates
    if consent_img_3.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
        # keep track of start time/frame for later
        consent_img_3.frameNStart = frameN  # exact frame index
        consent_img_3.tStart = t  # local t and not account for scr refresh
        consent_img_3.tStartRefresh = tThisFlipGlobal  # on global time
        win.timeOnFlip(consent_img_3, 'tStartRefresh')  # time at next scr refresh
        consent_img_3.setAutoDraw(True)
    
    # *consent_move_3* updates
    waitOnFlip = False
    if consent_move_3.status == NOT_STARTED and tThisFlip >= 0-frameTolerance:
        # keep track of start time/frame for later
        consent_move_3.frameNStart = frameN  # exact frame index
        consent_move_3.tStart = t  # local t and not account for scr refresh
        consent_move_3.tStartRefresh = tThisFlipGlobal  # on global time
        win.timeOnFlip(consent_move_3, 'tStartRefresh')  # time at next scr refresh
        consent_move_3.status = STARTED
        # keyboard checking is just starting
        waitOnFlip = True
        win.callOnFlip(consent_move_3.clock.reset)  # t=0 on next screen flip
        win.callOnFlip(consent_move_3.clearEvents, eventType='keyboard')  # clear events on next screen flip
    if consent_move_3.status == STARTED and not waitOnFlip:
        theseKeys = consent_move_3.getKeys(keyList=['space'], waitRelease=False)
        if len(theseKeys):
            theseKeys = theseKeys[0]  # at least one key was pressed
            
            # check for quit:
            if "escape" == theseKeys:
                endExpNow = True
            if consent_move_3.keys == []:  # then this was the first keypress
                consent_move_3.keys = theseKeys.name  # just the first key pressed
                consent_move_3.rt = theseKeys.rt
                # a response ends the routine
                continueRoutine = False
    
    # *keypress_continue_3* updates
    if keypress_continue_3.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
        # keep track of start time/frame for later
        keypress_continue_3.frameNStart = frameN  # exact frame index
        keypress_continue_3.tStart = t  # local t and not account for scr refresh
        keypress_continue_3.tStartRefresh = tThisFlipGlobal  # on global time
        win.timeOnFlip(keypress_continue_3, 'tStartRefresh')  # time at next scr refresh
        keypress_continue_3.setAutoDraw(True)
    
    # check for quit (typically the Esc key)
    if endExpNow or defaultKeyboard.getKeys(keyList=["escape"]):
        core.quit()
    
    # check if all components have finished
    if not continueRoutine:  # a component has requested a forced-end of Routine
        break
    continueRoutine = False  # will revert to True if at least one component still running
    for thisComponent in consent_3Components:
        if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
            continueRoutine = True
            break  # at least one component has not yet finished
    
    # refresh the screen
    if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
        win.flip()

# -------Ending Routine "consent_3"-------
for thisComponent in consent_3Components:
    if hasattr(thisComponent, "setAutoDraw"):
        thisComponent.setAutoDraw(False)
thisExp.addData('consent_img_3.started', consent_img_3.tStartRefresh)
thisExp.addData('consent_img_3.stopped', consent_img_3.tStopRefresh)
# check responses
if consent_move_3.keys in ['', [], None]:  # No response was made
    consent_move_3.keys = None
thisExp.addData('consent_move_3.keys',consent_move_3.keys)
if consent_move_3.keys != None:  # we had a response
    thisExp.addData('consent_move_3.rt', consent_move_3.rt)
thisExp.addData('consent_move_3.started', consent_move_3.tStartRefresh)
thisExp.addData('consent_move_3.stopped', consent_move_3.tStopRefresh)
thisExp.nextEntry()
thisExp.addData('keypress_continue_3.started', keypress_continue_3.tStartRefresh)
thisExp.addData('keypress_continue_3.stopped', keypress_continue_3.tStopRefresh)
# the Routine "consent_3" was not non-slip safe, so reset the non-slip timer
routineTimer.reset()

# ------Prepare to start Routine "consent_agree"-------
# update component parameters for each repeat
consent_img_agree.setImage('images/003-2015_onlineconsent_4.png')
consent_agreepress.keys = []
consent_agreepress.rt = []
# keep track of which components have finished
consent_agreeComponents = [consent_img_agree, consent_agreepress, keypress_agree]
for thisComponent in consent_agreeComponents:
    thisComponent.tStart = None
    thisComponent.tStop = None
    thisComponent.tStartRefresh = None
    thisComponent.tStopRefresh = None
    if hasattr(thisComponent, 'status'):
        thisComponent.status = NOT_STARTED
# reset timers
t = 0
_timeToFirstFrame = win.getFutureFlipTime(clock="now")
consent_agreeClock.reset(-_timeToFirstFrame)  # t0 is time of first possible flip
frameN = -1
continueRoutine = True

# -------Run Routine "consent_agree"-------
while continueRoutine:
    # get current time
    t = consent_agreeClock.getTime()
    tThisFlip = win.getFutureFlipTime(clock=consent_agreeClock)
    tThisFlipGlobal = win.getFutureFlipTime(clock=None)
    frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
    # update/draw components on each frame
    
    # *consent_img_agree* updates
    if consent_img_agree.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
        # keep track of start time/frame for later
        consent_img_agree.frameNStart = frameN  # exact frame index
        consent_img_agree.tStart = t  # local t and not account for scr refresh
        consent_img_agree.tStartRefresh = tThisFlipGlobal  # on global time
        win.timeOnFlip(consent_img_agree, 'tStartRefresh')  # time at next scr refresh
        consent_img_agree.setAutoDraw(True)
    
    # *consent_agreepress* updates
    waitOnFlip = False
    if consent_agreepress.status == NOT_STARTED and tThisFlip >= 0-frameTolerance:
        # keep track of start time/frame for later
        consent_agreepress.frameNStart = frameN  # exact frame index
        consent_agreepress.tStart = t  # local t and not account for scr refresh
        consent_agreepress.tStartRefresh = tThisFlipGlobal  # on global time
        win.timeOnFlip(consent_agreepress, 'tStartRefresh')  # time at next scr refresh
        consent_agreepress.status = STARTED
        # keyboard checking is just starting
        waitOnFlip = True
        win.callOnFlip(consent_agreepress.clock.reset)  # t=0 on next screen flip
    if consent_agreepress.status == STARTED and not waitOnFlip:
        theseKeys = consent_agreepress.getKeys(keyList=['space'], waitRelease=False)
        if len(theseKeys):
            theseKeys = theseKeys[0]  # at least one key was pressed
            
            # check for quit:
            if "escape" == theseKeys:
                endExpNow = True
            if consent_agreepress.keys == []:  # then this was the first keypress
                consent_agreepress.keys = theseKeys.name  # just the first key pressed
                consent_agreepress.rt = theseKeys.rt
                # a response ends the routine
                continueRoutine = False
    
    # *keypress_agree* updates
    if keypress_agree.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
        # keep track of start time/frame for later
        keypress_agree.frameNStart = frameN  # exact frame index
        keypress_agree.tStart = t  # local t and not account for scr refresh
        keypress_agree.tStartRefresh = tThisFlipGlobal  # on global time
        win.timeOnFlip(keypress_agree, 'tStartRefresh')  # time at next scr refresh
        keypress_agree.setAutoDraw(True)
    
    # check for quit (typically the Esc key)
    if endExpNow or defaultKeyboard.getKeys(keyList=["escape"]):
        core.quit()
    
    # check if all components have finished
    if not continueRoutine:  # a component has requested a forced-end of Routine
        break
    continueRoutine = False  # will revert to True if at least one component still running
    for thisComponent in consent_agreeComponents:
        if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
            continueRoutine = True
            break  # at least one component has not yet finished
    
    # refresh the screen
    if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
        win.flip()

# -------Ending Routine "consent_agree"-------
for thisComponent in consent_agreeComponents:
    if hasattr(thisComponent, "setAutoDraw"):
        thisComponent.setAutoDraw(False)
thisExp.addData('consent_img_agree.started', consent_img_agree.tStartRefresh)
thisExp.addData('consent_img_agree.stopped', consent_img_agree.tStopRefresh)
# check responses
if consent_agreepress.keys in ['', [], None]:  # No response was made
    consent_agreepress.keys = None
thisExp.addData('consent_agreepress.keys',consent_agreepress.keys)
if consent_agreepress.keys != None:  # we had a response
    thisExp.addData('consent_agreepress.rt', consent_agreepress.rt)
thisExp.addData('consent_agreepress.started', consent_agreepress.tStartRefresh)
thisExp.addData('consent_agreepress.stopped', consent_agreepress.tStopRefresh)
thisExp.nextEntry()
thisExp.addData('keypress_agree.started', keypress_agree.tStartRefresh)
thisExp.addData('keypress_agree.stopped', keypress_agree.tStopRefresh)
# the Routine "consent_agree" was not non-slip safe, so reset the non-slip timer
routineTimer.reset()

# ------Prepare to start Routine "email"-------
# update component parameters for each repeat
modify = False
text.text = ''
event.clearEvents('keyboard')
# keep track of which components have finished
emailComponents = [get_email, text]
for thisComponent in emailComponents:
    thisComponent.tStart = None
    thisComponent.tStop = None
    thisComponent.tStartRefresh = None
    thisComponent.tStopRefresh = None
    if hasattr(thisComponent, 'status'):
        thisComponent.status = NOT_STARTED
# reset timers
t = 0
_timeToFirstFrame = win.getFutureFlipTime(clock="now")
emailClock.reset(-_timeToFirstFrame)  # t0 is time of first possible flip
frameN = -1
continueRoutine = True

# -------Run Routine "email"-------
while continueRoutine:
    # get current time
    t = emailClock.getTime()
    tThisFlip = win.getFutureFlipTime(clock=emailClock)
    tThisFlipGlobal = win.getFutureFlipTime(clock=None)
    frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
    # update/draw components on each frame
    
    # *get_email* updates
    if get_email.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
        # keep track of start time/frame for later
        get_email.frameNStart = frameN  # exact frame index
        get_email.tStart = t  # local t and not account for scr refresh
        get_email.tStartRefresh = tThisFlipGlobal  # on global time
        win.timeOnFlip(get_email, 'tStartRefresh')  # time at next scr refresh
        get_email.setAutoDraw(True)
    
    # *text* updates
    if text.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
        # keep track of start time/frame for later
        text.frameNStart = frameN  # exact frame index
        text.tStart = t  # local t and not account for scr refresh
        text.tStartRefresh = tThisFlipGlobal  # on global time
        win.timeOnFlip(text, 'tStartRefresh')  # time at next scr refresh
        text.setAutoDraw(True)
    keys = event.getKeys()
    if len(keys):
        if 'space' in keys:
            text.text = text.text + ' '
        elif 'at' in keys:
            text.text = text.text + '@'
            modify = False
        elif 'period' in keys:
            text.text = text.text + '.'
        elif 'backspace' in keys:
            text.text = text.text[:-1]
        elif 'lshift' in keys or 'rshift' in keys:
            modify = True
        elif 'return' in keys:
            continueRoutine = False
        else:
            if modify:
                text.text = text.text + keys[0].upper()
                modify = False
            else:
                text.text = text.text + keys[0]
    
    # check for quit (typically the Esc key)
    if endExpNow or defaultKeyboard.getKeys(keyList=["escape"]):
        core.quit()
    
    # check if all components have finished
    if not continueRoutine:  # a component has requested a forced-end of Routine
        break
    continueRoutine = False  # will revert to True if at least one component still running
    for thisComponent in emailComponents:
        if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
            continueRoutine = True
            break  # at least one component has not yet finished
    
    # refresh the screen
    if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
        win.flip()

# -------Ending Routine "email"-------
for thisComponent in emailComponents:
    if hasattr(thisComponent, "setAutoDraw"):
        thisComponent.setAutoDraw(False)
thisExp.addData('get_email.started', get_email.tStartRefresh)
thisExp.addData('get_email.stopped', get_email.tStopRefresh)
thisExp.addData('text.started', text.tStartRefresh)
thisExp.addData('text.stopped', text.tStopRefresh)
thisExp.addData("email", text.text)
# the Routine "email" was not non-slip safe, so reset the non-slip timer
routineTimer.reset()

# ------Prepare to start Routine "instructions"-------
# update component parameters for each repeat
instr_key_resp.keys = []
instr_key_resp.rt = []
# keep track of which components have finished
instructionsComponents = [instruction, instr_key_resp]
for thisComponent in instructionsComponents:
    thisComponent.tStart = None
    thisComponent.tStop = None
    thisComponent.tStartRefresh = None
    thisComponent.tStopRefresh = None
    if hasattr(thisComponent, 'status'):
        thisComponent.status = NOT_STARTED
# reset timers
t = 0
_timeToFirstFrame = win.getFutureFlipTime(clock="now")
instructionsClock.reset(-_timeToFirstFrame)  # t0 is time of first possible flip
frameN = -1
continueRoutine = True

# -------Run Routine "instructions"-------
while continueRoutine:
    # get current time
    t = instructionsClock.getTime()
    tThisFlip = win.getFutureFlipTime(clock=instructionsClock)
    tThisFlipGlobal = win.getFutureFlipTime(clock=None)
    frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
    # update/draw components on each frame
    
    # *instruction* updates
    if instruction.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
        # keep track of start time/frame for later
        instruction.frameNStart = frameN  # exact frame index
        instruction.tStart = t  # local t and not account for scr refresh
        instruction.tStartRefresh = tThisFlipGlobal  # on global time
        win.timeOnFlip(instruction, 'tStartRefresh')  # time at next scr refresh
        instruction.setAutoDraw(True)
    
    # *instr_key_resp* updates
    waitOnFlip = False
    if instr_key_resp.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
        # keep track of start time/frame for later
        instr_key_resp.frameNStart = frameN  # exact frame index
        instr_key_resp.tStart = t  # local t and not account for scr refresh
        instr_key_resp.tStartRefresh = tThisFlipGlobal  # on global time
        win.timeOnFlip(instr_key_resp, 'tStartRefresh')  # time at next scr refresh
        instr_key_resp.status = STARTED
        # keyboard checking is just starting
        waitOnFlip = True
        win.callOnFlip(instr_key_resp.clock.reset)  # t=0 on next screen flip
        win.callOnFlip(instr_key_resp.clearEvents, eventType='keyboard')  # clear events on next screen flip
    if instr_key_resp.status == STARTED and not waitOnFlip:
        theseKeys = instr_key_resp.getKeys(keyList=['space'], waitRelease=False)
        if len(theseKeys):
            theseKeys = theseKeys[0]  # at least one key was pressed
            
            # check for quit:
            if "escape" == theseKeys:
                endExpNow = True
            if instr_key_resp.keys == []:  # then this was the first keypress
                instr_key_resp.keys = theseKeys.name  # just the first key pressed
                instr_key_resp.rt = theseKeys.rt
                # a response ends the routine
                continueRoutine = False
    
    # check for quit (typically the Esc key)
    if endExpNow or defaultKeyboard.getKeys(keyList=["escape"]):
        core.quit()
    
    # check if all components have finished
    if not continueRoutine:  # a component has requested a forced-end of Routine
        break
    continueRoutine = False  # will revert to True if at least one component still running
    for thisComponent in instructionsComponents:
        if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
            continueRoutine = True
            break  # at least one component has not yet finished
    
    # refresh the screen
    if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
        win.flip()

# -------Ending Routine "instructions"-------
for thisComponent in instructionsComponents:
    if hasattr(thisComponent, "setAutoDraw"):
        thisComponent.setAutoDraw(False)
thisExp.addData('instruction.started', instruction.tStartRefresh)
thisExp.addData('instruction.stopped', instruction.tStopRefresh)
# check responses
if instr_key_resp.keys in ['', [], None]:  # No response was made
    instr_key_resp.keys = None
thisExp.addData('instr_key_resp.keys',instr_key_resp.keys)
if instr_key_resp.keys != None:  # we had a response
    thisExp.addData('instr_key_resp.rt', instr_key_resp.rt)
thisExp.addData('instr_key_resp.started', instr_key_resp.tStartRefresh)
thisExp.addData('instr_key_resp.stopped', instr_key_resp.tStopRefresh)
thisExp.nextEntry()
thisExp.addData('instr_start', instruction.tStartRefresh)

# the Routine "instructions" was not non-slip safe, so reset the non-slip timer
routineTimer.reset()

# ------Prepare to start Routine "instructions_continue"-------
# update component parameters for each repeat
instr_c_key_resp.keys = []
instr_c_key_resp.rt = []
# keep track of which components have finished
instructions_continueComponents = [instruction_continue, instr_c_key_resp]
for thisComponent in instructions_continueComponents:
    thisComponent.tStart = None
    thisComponent.tStop = None
    thisComponent.tStartRefresh = None
    thisComponent.tStopRefresh = None
    if hasattr(thisComponent, 'status'):
        thisComponent.status = NOT_STARTED
# reset timers
t = 0
_timeToFirstFrame = win.getFutureFlipTime(clock="now")
instructions_continueClock.reset(-_timeToFirstFrame)  # t0 is time of first possible flip
frameN = -1
continueRoutine = True

# -------Run Routine "instructions_continue"-------
while continueRoutine:
    # get current time
    t = instructions_continueClock.getTime()
    tThisFlip = win.getFutureFlipTime(clock=instructions_continueClock)
    tThisFlipGlobal = win.getFutureFlipTime(clock=None)
    frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
    # update/draw components on each frame
    
    # *instruction_continue* updates
    if instruction_continue.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
        # keep track of start time/frame for later
        instruction_continue.frameNStart = frameN  # exact frame index
        instruction_continue.tStart = t  # local t and not account for scr refresh
        instruction_continue.tStartRefresh = tThisFlipGlobal  # on global time
        win.timeOnFlip(instruction_continue, 'tStartRefresh')  # time at next scr refresh
        instruction_continue.setAutoDraw(True)
    
    # *instr_c_key_resp* updates
    waitOnFlip = False
    if instr_c_key_resp.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
        # keep track of start time/frame for later
        instr_c_key_resp.frameNStart = frameN  # exact frame index
        instr_c_key_resp.tStart = t  # local t and not account for scr refresh
        instr_c_key_resp.tStartRefresh = tThisFlipGlobal  # on global time
        win.timeOnFlip(instr_c_key_resp, 'tStartRefresh')  # time at next scr refresh
        instr_c_key_resp.status = STARTED
        # keyboard checking is just starting
        waitOnFlip = True
        win.callOnFlip(instr_c_key_resp.clock.reset)  # t=0 on next screen flip
        win.callOnFlip(instr_c_key_resp.clearEvents, eventType='keyboard')  # clear events on next screen flip
    if instr_c_key_resp.status == STARTED and not waitOnFlip:
        theseKeys = instr_c_key_resp.getKeys(keyList=['space'], waitRelease=False)
        if len(theseKeys):
            theseKeys = theseKeys[0]  # at least one key was pressed
            
            # check for quit:
            if "escape" == theseKeys:
                endExpNow = True
            if instr_c_key_resp.keys == []:  # then this was the first keypress
                instr_c_key_resp.keys = theseKeys.name  # just the first key pressed
                instr_c_key_resp.rt = theseKeys.rt
                # a response ends the routine
                continueRoutine = False
    
    # check for quit (typically the Esc key)
    if endExpNow or defaultKeyboard.getKeys(keyList=["escape"]):
        core.quit()
    
    # check if all components have finished
    if not continueRoutine:  # a component has requested a forced-end of Routine
        break
    continueRoutine = False  # will revert to True if at least one component still running
    for thisComponent in instructions_continueComponents:
        if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
            continueRoutine = True
            break  # at least one component has not yet finished
    
    # refresh the screen
    if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
        win.flip()

# -------Ending Routine "instructions_continue"-------
for thisComponent in instructions_continueComponents:
    if hasattr(thisComponent, "setAutoDraw"):
        thisComponent.setAutoDraw(False)
thisExp.addData('instruction_continue.started', instruction_continue.tStartRefresh)
thisExp.addData('instruction_continue.stopped', instruction_continue.tStopRefresh)
# check responses
if instr_c_key_resp.keys in ['', [], None]:  # No response was made
    instr_c_key_resp.keys = None
thisExp.addData('instr_c_key_resp.keys',instr_c_key_resp.keys)
if instr_c_key_resp.keys != None:  # we had a response
    thisExp.addData('instr_c_key_resp.rt', instr_c_key_resp.rt)
thisExp.addData('instr_c_key_resp.started', instr_c_key_resp.tStartRefresh)
thisExp.addData('instr_c_key_resp.stopped', instr_c_key_resp.tStopRefresh)
thisExp.nextEntry()
thisExp.addData('instr_start', instruction_continue.tStartRefresh)



# the Routine "instructions_continue" was not non-slip safe, so reset the non-slip timer
routineTimer.reset()

# ------Prepare to start Routine "instructions_continue_2"-------
# update component parameters for each repeat
instr_c2_key_resp.keys = []
instr_c2_key_resp.rt = []
# keep track of which components have finished
instructions_continue_2Components = [instruction_continue_2, instr_c2_key_resp]
for thisComponent in instructions_continue_2Components:
    thisComponent.tStart = None
    thisComponent.tStop = None
    thisComponent.tStartRefresh = None
    thisComponent.tStopRefresh = None
    if hasattr(thisComponent, 'status'):
        thisComponent.status = NOT_STARTED
# reset timers
t = 0
_timeToFirstFrame = win.getFutureFlipTime(clock="now")
instructions_continue_2Clock.reset(-_timeToFirstFrame)  # t0 is time of first possible flip
frameN = -1
continueRoutine = True

# -------Run Routine "instructions_continue_2"-------
while continueRoutine:
    # get current time
    t = instructions_continue_2Clock.getTime()
    tThisFlip = win.getFutureFlipTime(clock=instructions_continue_2Clock)
    tThisFlipGlobal = win.getFutureFlipTime(clock=None)
    frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
    # update/draw components on each frame
    
    # *instruction_continue_2* updates
    if instruction_continue_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
        # keep track of start time/frame for later
        instruction_continue_2.frameNStart = frameN  # exact frame index
        instruction_continue_2.tStart = t  # local t and not account for scr refresh
        instruction_continue_2.tStartRefresh = tThisFlipGlobal  # on global time
        win.timeOnFlip(instruction_continue_2, 'tStartRefresh')  # time at next scr refresh
        instruction_continue_2.setAutoDraw(True)
    
    # *instr_c2_key_resp* updates
    waitOnFlip = False
    if instr_c2_key_resp.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
        # keep track of start time/frame for later
        instr_c2_key_resp.frameNStart = frameN  # exact frame index
        instr_c2_key_resp.tStart = t  # local t and not account for scr refresh
        instr_c2_key_resp.tStartRefresh = tThisFlipGlobal  # on global time
        win.timeOnFlip(instr_c2_key_resp, 'tStartRefresh')  # time at next scr refresh
        instr_c2_key_resp.status = STARTED
        # keyboard checking is just starting
        waitOnFlip = True
        win.callOnFlip(instr_c2_key_resp.clock.reset)  # t=0 on next screen flip
        win.callOnFlip(instr_c2_key_resp.clearEvents, eventType='keyboard')  # clear events on next screen flip
    if instr_c2_key_resp.status == STARTED and not waitOnFlip:
        theseKeys = instr_c2_key_resp.getKeys(keyList=['space'], waitRelease=False)
        if len(theseKeys):
            theseKeys = theseKeys[0]  # at least one key was pressed
            
            # check for quit:
            if "escape" == theseKeys:
                endExpNow = True
            if instr_c2_key_resp.keys == []:  # then this was the first keypress
                instr_c2_key_resp.keys = theseKeys.name  # just the first key pressed
                instr_c2_key_resp.rt = theseKeys.rt
                # a response ends the routine
                continueRoutine = False
    
    # check for quit (typically the Esc key)
    if endExpNow or defaultKeyboard.getKeys(keyList=["escape"]):
        core.quit()
    
    # check if all components have finished
    if not continueRoutine:  # a component has requested a forced-end of Routine
        break
    continueRoutine = False  # will revert to True if at least one component still running
    for thisComponent in instructions_continue_2Components:
        if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
            continueRoutine = True
            break  # at least one component has not yet finished
    
    # refresh the screen
    if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
        win.flip()

# -------Ending Routine "instructions_continue_2"-------
for thisComponent in instructions_continue_2Components:
    if hasattr(thisComponent, "setAutoDraw"):
        thisComponent.setAutoDraw(False)
thisExp.addData('instruction_continue_2.started', instruction_continue_2.tStartRefresh)
thisExp.addData('instruction_continue_2.stopped', instruction_continue_2.tStopRefresh)
# check responses
if instr_c2_key_resp.keys in ['', [], None]:  # No response was made
    instr_c2_key_resp.keys = None
thisExp.addData('instr_c2_key_resp.keys',instr_c2_key_resp.keys)
if instr_c2_key_resp.keys != None:  # we had a response
    thisExp.addData('instr_c2_key_resp.rt', instr_c2_key_resp.rt)
thisExp.addData('instr_c2_key_resp.started', instr_c2_key_resp.tStartRefresh)
thisExp.addData('instr_c2_key_resp.stopped', instr_c2_key_resp.tStopRefresh)
thisExp.nextEntry()
thisExp.addData('instr_start', instruction_continue_2.tStartRefresh)



# the Routine "instructions_continue_2" was not non-slip safe, so reset the non-slip timer
routineTimer.reset()

# set up handler to look after randomisation of conditions etc
training_loop = data.TrialHandler(nReps=1, method='sequential', 
    extraInfo=expInfo, originPath=-1,
    trialList=data.importConditions('trainingconditions.xlsx'),
    seed=None, name='training_loop')
thisExp.addLoop(training_loop)  # add the loop to the experiment
thisTraining_loop = training_loop.trialList[0]  # so we can initialise stimuli with some values
# abbreviate parameter names if possible (e.g. rgb = thisTraining_loop.rgb)
if thisTraining_loop != None:
    for paramName in thisTraining_loop:
        exec('{} = thisTraining_loop[paramName]'.format(paramName))

for thisTraining_loop in training_loop:
    currentLoop = training_loop
    # abbreviate parameter names if possible (e.g. rgb = thisTraining_loop.rgb)
    if thisTraining_loop != None:
        for paramName in thisTraining_loop:
            exec('{} = thisTraining_loop[paramName]'.format(paramName))
    
    # ------Prepare to start Routine "training_choice_click"-------
    # update component parameters for each repeat
    cue_sound_2.setSound(sound_cue, secs=2, hamming=True)
    cue_sound_2.setVolume(0.5, log=False)
    # resetting at the beggining of each trial
    score = 0
    selector_reward_2.opacity = 0
    reward_2.opacity = 0
    sure_2.opacity = 0
    end_routine = False
    made_risk_choice = False
    made_sure_choice = False
    click_choice = 0
    click_reward = 0
    
    dur = cue_sound_2.getDuration()
    prob = probability
    mag = risk_amount
    
    # setup some python lists for storing info about the mouse_2
    mouse_2.x = []
    mouse_2.y = []
    mouse_2.leftButton = []
    mouse_2.midButton = []
    mouse_2.rightButton = []
    mouse_2.time = []
    mouse_2.clicked_name = []
    gotValidClick = False  # until a click is received
    # keep track of which components have finished
    training_choice_clickComponents = [cross_2, cue_sound_2, mouse_2, sure_2, risk_2, reward_2, selector_risk_2, selector_sure_2, selector_reward_2]
    for thisComponent in training_choice_clickComponents:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    training_choice_clickClock.reset(-_timeToFirstFrame)  # t0 is time of first possible flip
    frameN = -1
    continueRoutine = True
    
    # -------Run Routine "training_choice_click"-------
    while continueRoutine:
        # get current time
        t = training_choice_clickClock.getTime()
        tThisFlip = win.getFutureFlipTime(clock=training_choice_clickClock)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *cross_2* updates
        if cross_2.status == NOT_STARTED and tThisFlip >= 0-frameTolerance:
            # keep track of start time/frame for later
            cross_2.frameNStart = frameN  # exact frame index
            cross_2.tStart = t  # local t and not account for scr refresh
            cross_2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(cross_2, 'tStartRefresh')  # time at next scr refresh
            cross_2.setAutoDraw(True)
        if cross_2.status == STARTED:
            # is it time to stop? (based on global clock, using actual start)
            if tThisFlipGlobal > cross_2.tStartRefresh + 0.5-frameTolerance:
                # keep track of stop time/frame for later
                cross_2.tStop = t  # not accounting for scr refresh
                cross_2.frameNStop = frameN  # exact frame index
                win.timeOnFlip(cross_2, 'tStopRefresh')  # time at next scr refresh
                cross_2.setAutoDraw(False)
        # start/stop cue_sound_2
        if cue_sound_2.status == NOT_STARTED and tThisFlip >= 0.5-frameTolerance:
            # keep track of start time/frame for later
            cue_sound_2.frameNStart = frameN  # exact frame index
            cue_sound_2.tStart = t  # local t and not account for scr refresh
            cue_sound_2.tStartRefresh = tThisFlipGlobal  # on global time
            cue_sound_2.play(when=win)  # sync with win flip
        if cue_sound_2.status == STARTED:
            # is it time to stop? (based on global clock, using actual start)
            if tThisFlipGlobal > cue_sound_2.tStartRefresh + 2-frameTolerance:
                # keep track of stop time/frame for later
                cue_sound_2.tStop = t  # not accounting for scr refresh
                cue_sound_2.frameNStop = frameN  # exact frame index
                win.timeOnFlip(cue_sound_2, 'tStopRefresh')  # time at next scr refresh
                cue_sound_2.stop()
        if forced == 0:
            sure_2.opacity =1
        if mouse_2.isPressedIn(sure_2) and made_risk_choice == False and made_sure_choice == False and forced == 0:
            # showing the selector on screen
            click_choice = t
            thisExp.addData('click_choice', click_choice)
            selector_sure_2.opacity = 1
            reward_2.opacity = 1
            made_sure_choice = True
            # saving choice data
            thisExp.addData('risk_choice', 0)
            score = sure_amount
            thisExp.addData('score', sure_amount)
        elif mouse.isPressedIn(risk_2) and made_risk_choice == False and made_sure_choice == False:
            # showing the selector on screen
            click_choice = t
            thisExp.addData('click_choice', click_choice)
            selector_risk_2.opacity = 1
            reward_2.opacity = 1
            made_risk_choice = True
            # saving choice data
            thisExp.addData('risk_choice', 1)
            score = risk_amount * risk_outcome
            thisExp.addData('score', score)
        elif made_risk_choice == True or made_sure_choice == True:
            if mouse.isPressedIn(reward_2):
                # removing selector from choice ports
                click_reward = t
                thisExp.addData('click_reward', click_reward)
                selector_risk_2.opacity = 0
                selector_sure_2.opacity = 0
                selector_reward_2.opacity = 1
                #win.flip()
                # adding a wait duration of 0.5 second before ending the routine
                clock.reset()
                #wait_duration = 0.5
                while clock.getTime() < 0.5:
                    # do nothing
                    continueRoutine = True
                continueRoutine = False
        
        # *mouse_2* updates
        if mouse_2.status == NOT_STARTED and t >= 2-frameTolerance:
            # keep track of start time/frame for later
            mouse_2.frameNStart = frameN  # exact frame index
            mouse_2.tStart = t  # local t and not account for scr refresh
            mouse_2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(mouse_2, 'tStartRefresh')  # time at next scr refresh
            mouse_2.status = STARTED
            mouse_2.mouseClock.reset()
            prevButtonState = mouse_2.getPressed()  # if button is down already this ISN'T a new click
        if mouse_2.status == STARTED:  # only update if started and not finished!
            buttons = mouse_2.getPressed()
            if buttons != prevButtonState:  # button state changed?
                prevButtonState = buttons
                if sum(buttons) > 0:  # state changed to a new click
                    # check if the mouse was inside our 'clickable' objects
                    gotValidClick = False
                    for obj in [sure_2, risk_2, reward_2]:
                        if obj.contains(mouse_2):
                            gotValidClick = True
                            mouse_2.clicked_name.append(obj.name)
                    x, y = mouse_2.getPos()
                    mouse_2.x.append(x)
                    mouse_2.y.append(y)
                    buttons = mouse_2.getPressed()
                    mouse_2.leftButton.append(buttons[0])
                    mouse_2.midButton.append(buttons[1])
                    mouse_2.rightButton.append(buttons[2])
                    mouse_2.time.append(mouse_2.mouseClock.getTime())
        
        # *sure_2* updates
        if sure_2.status == NOT_STARTED and tThisFlip >= 2-frameTolerance:
            # keep track of start time/frame for later
            sure_2.frameNStart = frameN  # exact frame index
            sure_2.tStart = t  # local t and not account for scr refresh
            sure_2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(sure_2, 'tStartRefresh')  # time at next scr refresh
            sure_2.setAutoDraw(True)
        
        # *risk_2* updates
        if risk_2.status == NOT_STARTED and tThisFlip >= 2-frameTolerance:
            # keep track of start time/frame for later
            risk_2.frameNStart = frameN  # exact frame index
            risk_2.tStart = t  # local t and not account for scr refresh
            risk_2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(risk_2, 'tStartRefresh')  # time at next scr refresh
            risk_2.setAutoDraw(True)
        
        # *reward_2* updates
        if reward_2.status == NOT_STARTED and tThisFlip >= 2-frameTolerance:
            # keep track of start time/frame for later
            reward_2.frameNStart = frameN  # exact frame index
            reward_2.tStart = t  # local t and not account for scr refresh
            reward_2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(reward_2, 'tStartRefresh')  # time at next scr refresh
            reward_2.setAutoDraw(True)
        
        # *selector_risk_2* updates
        if selector_risk_2.status == NOT_STARTED and tThisFlip >= 2-frameTolerance:
            # keep track of start time/frame for later
            selector_risk_2.frameNStart = frameN  # exact frame index
            selector_risk_2.tStart = t  # local t and not account for scr refresh
            selector_risk_2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(selector_risk_2, 'tStartRefresh')  # time at next scr refresh
            selector_risk_2.setAutoDraw(True)
        
        # *selector_sure_2* updates
        if selector_sure_2.status == NOT_STARTED and tThisFlip >= 2-frameTolerance:
            # keep track of start time/frame for later
            selector_sure_2.frameNStart = frameN  # exact frame index
            selector_sure_2.tStart = t  # local t and not account for scr refresh
            selector_sure_2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(selector_sure_2, 'tStartRefresh')  # time at next scr refresh
            selector_sure_2.setAutoDraw(True)
        
        # *selector_reward_2* updates
        if selector_reward_2.status == NOT_STARTED and tThisFlip >= 2-frameTolerance:
            # keep track of start time/frame for later
            selector_reward_2.frameNStart = frameN  # exact frame index
            selector_reward_2.tStart = t  # local t and not account for scr refresh
            selector_reward_2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(selector_reward_2, 'tStartRefresh')  # time at next scr refresh
            selector_reward_2.setAutoDraw(True)
        
        # check for quit (typically the Esc key)
        if endExpNow or defaultKeyboard.getKeys(keyList=["escape"]):
            core.quit()
        
        # check if all components have finished
        if not continueRoutine:  # a component has requested a forced-end of Routine
            break
        continueRoutine = False  # will revert to True if at least one component still running
        for thisComponent in training_choice_clickComponents:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # -------Ending Routine "training_choice_click"-------
    for thisComponent in training_choice_clickComponents:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    training_loop.addData('cross_2.started', cross_2.tStartRefresh)
    training_loop.addData('cross_2.stopped', cross_2.tStopRefresh)
    cue_sound_2.stop()  # ensure sound has stopped at end of routine
    training_loop.addData('cue_sound_2.started', cue_sound_2.tStartRefresh)
    training_loop.addData('cue_sound_2.stopped', cue_sound_2.tStopRefresh)
    thisExp.addData('fixcross_start', cross_2.tStartRefresh)
    thisExp.addData('cuesound_start', cue_sound_2.tStartRefresh)
    thisExp.addData('stimuli_start', sure_2.tStartRefresh)
    # store data for training_loop (TrialHandler)
    training_loop.addData('mouse_2.x', mouse_2.x)
    training_loop.addData('mouse_2.y', mouse_2.y)
    training_loop.addData('mouse_2.leftButton', mouse_2.leftButton)
    training_loop.addData('mouse_2.midButton', mouse_2.midButton)
    training_loop.addData('mouse_2.rightButton', mouse_2.rightButton)
    training_loop.addData('mouse_2.time', mouse_2.time)
    training_loop.addData('mouse_2.clicked_name', mouse_2.clicked_name)
    training_loop.addData('mouse_2.started', mouse_2.tStart)
    training_loop.addData('mouse_2.stopped', mouse_2.tStop)
    training_loop.addData('sure_2.started', sure_2.tStartRefresh)
    training_loop.addData('sure_2.stopped', sure_2.tStopRefresh)
    training_loop.addData('risk_2.started', risk_2.tStartRefresh)
    training_loop.addData('risk_2.stopped', risk_2.tStopRefresh)
    training_loop.addData('reward_2.started', reward_2.tStartRefresh)
    training_loop.addData('reward_2.stopped', reward_2.tStopRefresh)
    training_loop.addData('selector_risk_2.started', selector_risk_2.tStartRefresh)
    training_loop.addData('selector_risk_2.stopped', selector_risk_2.tStopRefresh)
    training_loop.addData('selector_sure_2.started', selector_sure_2.tStartRefresh)
    training_loop.addData('selector_sure_2.stopped', selector_sure_2.tStopRefresh)
    training_loop.addData('selector_reward_2.started', selector_reward_2.tStartRefresh)
    training_loop.addData('selector_reward_2.stopped', selector_reward_2.tStopRefresh)
    # the Routine "training_choice_click" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # ------Prepare to start Routine "training_reward_screen"-------
    # update component parameters for each repeat
    coin_r2.setSize(coin_risk_size)
    coin_r2.setImage(coin_risk)
    coin_s2.setImage(coin_sure)
    risk_circle_2.setImage(reward_circle)
    sure_sound_2.setSound('sounds/reward-3.wav', secs=2.75, hamming=True)
    sure_sound_2.setVolume(0, log=False)
    risk_sound_2.setSound(risk_reward_sound, secs=2.75, hamming=True)
    risk_sound_2.setVolume(0, log=False)
    risk_circle_2.opacity = 0
    sure_circle_2.opacity = 0
    coin_bag_2.opacity = 0
    coin_r2.opacity = 0
    coin_s2.opacity = 0
    if made_risk_choice: 
        risk_circle_2.opacity = 1
        if score != 0:
            coin_r2.opacity = 1
            coin_bag_2.opacity = 1
            risk_sound_2.setVolume(1)
            risk_sound_2.play()
    else: 
        sure_circle_2.opacity = 1
        coin_s2.opacity = 1
        coin_bag_2.opacity = 1
        sure_sound_2.setVolume(1)
        sure_sound_2.play()
    # keep track of which components have finished
    training_reward_screenComponents = [coin_r2, coin_s2, coin_bag_2, sure_circle_2, risk_circle_2, sure_sound_2, risk_sound_2]
    for thisComponent in training_reward_screenComponents:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    training_reward_screenClock.reset(-_timeToFirstFrame)  # t0 is time of first possible flip
    frameN = -1
    continueRoutine = True
    
    # -------Run Routine "training_reward_screen"-------
    while continueRoutine:
        # get current time
        t = training_reward_screenClock.getTime()
        tThisFlip = win.getFutureFlipTime(clock=training_reward_screenClock)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *coin_r2* updates
        if coin_r2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            coin_r2.frameNStart = frameN  # exact frame index
            coin_r2.tStart = t  # local t and not account for scr refresh
            coin_r2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(coin_r2, 'tStartRefresh')  # time at next scr refresh
            coin_r2.setAutoDraw(True)
        
        # *coin_s2* updates
        if coin_s2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            coin_s2.frameNStart = frameN  # exact frame index
            coin_s2.tStart = t  # local t and not account for scr refresh
            coin_s2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(coin_s2, 'tStartRefresh')  # time at next scr refresh
            coin_s2.setAutoDraw(True)
        
        # *coin_bag_2* updates
        if coin_bag_2.status == NOT_STARTED and tThisFlip >= 0-frameTolerance:
            # keep track of start time/frame for later
            coin_bag_2.frameNStart = frameN  # exact frame index
            coin_bag_2.tStart = t  # local t and not account for scr refresh
            coin_bag_2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(coin_bag_2, 'tStartRefresh')  # time at next scr refresh
            coin_bag_2.setAutoDraw(True)
        
        # *sure_circle_2* updates
        if sure_circle_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            sure_circle_2.frameNStart = frameN  # exact frame index
            sure_circle_2.tStart = t  # local t and not account for scr refresh
            sure_circle_2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(sure_circle_2, 'tStartRefresh')  # time at next scr refresh
            sure_circle_2.setAutoDraw(True)
        
        # *risk_circle_2* updates
        if risk_circle_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            risk_circle_2.frameNStart = frameN  # exact frame index
            risk_circle_2.tStart = t  # local t and not account for scr refresh
            risk_circle_2.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(risk_circle_2, 'tStartRefresh')  # time at next scr refresh
            risk_circle_2.setAutoDraw(True)
        # start/stop sure_sound_2
        if sure_sound_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            sure_sound_2.frameNStart = frameN  # exact frame index
            sure_sound_2.tStart = t  # local t and not account for scr refresh
            sure_sound_2.tStartRefresh = tThisFlipGlobal  # on global time
            sure_sound_2.play(when=win)  # sync with win flip
        if sure_sound_2.status == STARTED:
            # is it time to stop? (based on global clock, using actual start)
            if tThisFlipGlobal > sure_sound_2.tStartRefresh + 2.75-frameTolerance:
                # keep track of stop time/frame for later
                sure_sound_2.tStop = t  # not accounting for scr refresh
                sure_sound_2.frameNStop = frameN  # exact frame index
                win.timeOnFlip(sure_sound_2, 'tStopRefresh')  # time at next scr refresh
                sure_sound_2.stop()
        # start/stop risk_sound_2
        if risk_sound_2.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            risk_sound_2.frameNStart = frameN  # exact frame index
            risk_sound_2.tStart = t  # local t and not account for scr refresh
            risk_sound_2.tStartRefresh = tThisFlipGlobal  # on global time
            risk_sound_2.play(when=win)  # sync with win flip
        if risk_sound_2.status == STARTED:
            # is it time to stop? (based on global clock, using actual start)
            if tThisFlipGlobal > risk_sound_2.tStartRefresh + 2.75-frameTolerance:
                # keep track of stop time/frame for later
                risk_sound_2.tStop = t  # not accounting for scr refresh
                risk_sound_2.frameNStop = frameN  # exact frame index
                win.timeOnFlip(risk_sound_2, 'tStopRefresh')  # time at next scr refresh
                risk_sound_2.stop()
        if risk_sound_2.status == FINISHED:
            continueRoutine = False
        elif sure_sound_2.status == FINISHED:
            continueRoutine = False
        
        
        # check for quit (typically the Esc key)
        if endExpNow or defaultKeyboard.getKeys(keyList=["escape"]):
            core.quit()
        
        # check if all components have finished
        if not continueRoutine:  # a component has requested a forced-end of Routine
            break
        continueRoutine = False  # will revert to True if at least one component still running
        for thisComponent in training_reward_screenComponents:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # -------Ending Routine "training_reward_screen"-------
    for thisComponent in training_reward_screenComponents:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    training_loop.addData('coin_r2.started', coin_r2.tStartRefresh)
    training_loop.addData('coin_r2.stopped', coin_r2.tStopRefresh)
    training_loop.addData('coin_s2.started', coin_s2.tStartRefresh)
    training_loop.addData('coin_s2.stopped', coin_s2.tStopRefresh)
    training_loop.addData('coin_bag_2.started', coin_bag_2.tStartRefresh)
    training_loop.addData('coin_bag_2.stopped', coin_bag_2.tStopRefresh)
    training_loop.addData('sure_circle_2.started', sure_circle_2.tStartRefresh)
    training_loop.addData('sure_circle_2.stopped', sure_circle_2.tStopRefresh)
    training_loop.addData('risk_circle_2.started', risk_circle_2.tStartRefresh)
    training_loop.addData('risk_circle_2.stopped', risk_circle_2.tStopRefresh)
    sure_sound_2.stop()  # ensure sound has stopped at end of routine
    training_loop.addData('sure_sound_2.started', sure_sound_2.tStartRefresh)
    training_loop.addData('sure_sound_2.stopped', sure_sound_2.tStopRefresh)
    risk_sound_2.stop()  # ensure sound has stopped at end of routine
    training_loop.addData('risk_sound_2.started', risk_sound_2.tStartRefresh)
    training_loop.addData('risk_sound_2.stopped', risk_sound_2.tStopRefresh)
    thisExp.addData('reward_start', sure_circle_2.tStartRefresh)
    # the Routine "training_reward_screen" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    thisExp.nextEntry()
    
# completed 1 repeats of 'training_loop'


# ------Prepare to start Routine "instructions_aftertraining"-------
# update component parameters for each repeat
instr_c3_atr_key_resp.keys = []
instr_c3_atr_key_resp.rt = []
# keep track of which components have finished
instructions_aftertrainingComponents = [instruction_continue_3, instr_c3_atr_key_resp]
for thisComponent in instructions_aftertrainingComponents:
    thisComponent.tStart = None
    thisComponent.tStop = None
    thisComponent.tStartRefresh = None
    thisComponent.tStopRefresh = None
    if hasattr(thisComponent, 'status'):
        thisComponent.status = NOT_STARTED
# reset timers
t = 0
_timeToFirstFrame = win.getFutureFlipTime(clock="now")
instructions_aftertrainingClock.reset(-_timeToFirstFrame)  # t0 is time of first possible flip
frameN = -1
continueRoutine = True

# -------Run Routine "instructions_aftertraining"-------
while continueRoutine:
    # get current time
    t = instructions_aftertrainingClock.getTime()
    tThisFlip = win.getFutureFlipTime(clock=instructions_aftertrainingClock)
    tThisFlipGlobal = win.getFutureFlipTime(clock=None)
    frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
    # update/draw components on each frame
    
    # *instruction_continue_3* updates
    if instruction_continue_3.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
        # keep track of start time/frame for later
        instruction_continue_3.frameNStart = frameN  # exact frame index
        instruction_continue_3.tStart = t  # local t and not account for scr refresh
        instruction_continue_3.tStartRefresh = tThisFlipGlobal  # on global time
        win.timeOnFlip(instruction_continue_3, 'tStartRefresh')  # time at next scr refresh
        instruction_continue_3.setAutoDraw(True)
    
    # *instr_c3_atr_key_resp* updates
    waitOnFlip = False
    if instr_c3_atr_key_resp.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
        # keep track of start time/frame for later
        instr_c3_atr_key_resp.frameNStart = frameN  # exact frame index
        instr_c3_atr_key_resp.tStart = t  # local t and not account for scr refresh
        instr_c3_atr_key_resp.tStartRefresh = tThisFlipGlobal  # on global time
        win.timeOnFlip(instr_c3_atr_key_resp, 'tStartRefresh')  # time at next scr refresh
        instr_c3_atr_key_resp.status = STARTED
        # keyboard checking is just starting
        waitOnFlip = True
        win.callOnFlip(instr_c3_atr_key_resp.clock.reset)  # t=0 on next screen flip
        win.callOnFlip(instr_c3_atr_key_resp.clearEvents, eventType='keyboard')  # clear events on next screen flip
    if instr_c3_atr_key_resp.status == STARTED and not waitOnFlip:
        theseKeys = instr_c3_atr_key_resp.getKeys(keyList=['space'], waitRelease=False)
        if len(theseKeys):
            theseKeys = theseKeys[0]  # at least one key was pressed
            
            # check for quit:
            if "escape" == theseKeys:
                endExpNow = True
            if instr_c3_atr_key_resp.keys == []:  # then this was the first keypress
                instr_c3_atr_key_resp.keys = theseKeys.name  # just the first key pressed
                instr_c3_atr_key_resp.rt = theseKeys.rt
                # a response ends the routine
                continueRoutine = False
    
    # check for quit (typically the Esc key)
    if endExpNow or defaultKeyboard.getKeys(keyList=["escape"]):
        core.quit()
    
    # check if all components have finished
    if not continueRoutine:  # a component has requested a forced-end of Routine
        break
    continueRoutine = False  # will revert to True if at least one component still running
    for thisComponent in instructions_aftertrainingComponents:
        if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
            continueRoutine = True
            break  # at least one component has not yet finished
    
    # refresh the screen
    if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
        win.flip()

# -------Ending Routine "instructions_aftertraining"-------
for thisComponent in instructions_aftertrainingComponents:
    if hasattr(thisComponent, "setAutoDraw"):
        thisComponent.setAutoDraw(False)
thisExp.addData('instruction_continue_3.started', instruction_continue_3.tStartRefresh)
thisExp.addData('instruction_continue_3.stopped', instruction_continue_3.tStopRefresh)
# check responses
if instr_c3_atr_key_resp.keys in ['', [], None]:  # No response was made
    instr_c3_atr_key_resp.keys = None
thisExp.addData('instr_c3_atr_key_resp.keys',instr_c3_atr_key_resp.keys)
if instr_c3_atr_key_resp.keys != None:  # we had a response
    thisExp.addData('instr_c3_atr_key_resp.rt', instr_c3_atr_key_resp.rt)
thisExp.addData('instr_c3_atr_key_resp.started', instr_c3_atr_key_resp.tStartRefresh)
thisExp.addData('instr_c3_atr_key_resp.stopped', instr_c3_atr_key_resp.tStopRefresh)
thisExp.nextEntry()
thisExp.addData('instr_start', instruction_continue_3.tStartRefresh)



# the Routine "instructions_aftertraining" was not non-slip safe, so reset the non-slip timer
routineTimer.reset()

# set up handler to look after randomisation of conditions etc
trials = data.TrialHandler(nReps=1, method='random', 
    extraInfo=expInfo, originPath=-1,
    trialList=data.importConditions('conditions_test.xlsx'),
    seed=None, name='trials')
thisExp.addLoop(trials)  # add the loop to the experiment
thisTrial = trials.trialList[0]  # so we can initialise stimuli with some values
# abbreviate parameter names if possible (e.g. rgb = thisTrial.rgb)
if thisTrial != None:
    for paramName in thisTrial:
        exec('{} = thisTrial[paramName]'.format(paramName))

for thisTrial in trials:
    currentLoop = trials
    # abbreviate parameter names if possible (e.g. rgb = thisTrial.rgb)
    if thisTrial != None:
        for paramName in thisTrial:
            exec('{} = thisTrial[paramName]'.format(paramName))
    
    # ------Prepare to start Routine "free_choice_click"-------
    # update component parameters for each repeat
    cue_sound.setSound(sound_cue, secs=2, hamming=True)
    cue_sound.setVolume(0.5, log=False)
    # resetting at the beggining of each trial
    score = 0
    selector_reward.opacity = 0
    reward.opacity = 0
    end_routine = False
    made_risk_choice = False
    made_sure_choice = False
    click_choice = 0
    click_reward = 0
    
    dur = cue_sound.getDuration()
    prob = probability
    mag = risk_amount
    
    # setup some python lists for storing info about the mouse
    mouse.x = []
    mouse.y = []
    mouse.leftButton = []
    mouse.midButton = []
    mouse.rightButton = []
    mouse.time = []
    mouse.clicked_name = []
    gotValidClick = False  # until a click is received
    # keep track of which components have finished
    free_choice_clickComponents = [cross, cue_sound, mouse, sure, risk, reward, selector_risk, selector_sure, selector_reward]
    for thisComponent in free_choice_clickComponents:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    free_choice_clickClock.reset(-_timeToFirstFrame)  # t0 is time of first possible flip
    frameN = -1
    continueRoutine = True
    
    # -------Run Routine "free_choice_click"-------
    while continueRoutine:
        # get current time
        t = free_choice_clickClock.getTime()
        tThisFlip = win.getFutureFlipTime(clock=free_choice_clickClock)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *cross* updates
        if cross.status == NOT_STARTED and tThisFlip >= 0-frameTolerance:
            # keep track of start time/frame for later
            cross.frameNStart = frameN  # exact frame index
            cross.tStart = t  # local t and not account for scr refresh
            cross.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(cross, 'tStartRefresh')  # time at next scr refresh
            cross.setAutoDraw(True)
        if cross.status == STARTED:
            # is it time to stop? (based on global clock, using actual start)
            if tThisFlipGlobal > cross.tStartRefresh + 0.5-frameTolerance:
                # keep track of stop time/frame for later
                cross.tStop = t  # not accounting for scr refresh
                cross.frameNStop = frameN  # exact frame index
                win.timeOnFlip(cross, 'tStopRefresh')  # time at next scr refresh
                cross.setAutoDraw(False)
        # start/stop cue_sound
        if cue_sound.status == NOT_STARTED and tThisFlip >= 0.5-frameTolerance:
            # keep track of start time/frame for later
            cue_sound.frameNStart = frameN  # exact frame index
            cue_sound.tStart = t  # local t and not account for scr refresh
            cue_sound.tStartRefresh = tThisFlipGlobal  # on global time
            cue_sound.play(when=win)  # sync with win flip
        if cue_sound.status == STARTED:
            # is it time to stop? (based on global clock, using actual start)
            if tThisFlipGlobal > cue_sound.tStartRefresh + 2-frameTolerance:
                # keep track of stop time/frame for later
                cue_sound.tStop = t  # not accounting for scr refresh
                cue_sound.frameNStop = frameN  # exact frame index
                win.timeOnFlip(cue_sound, 'tStopRefresh')  # time at next scr refresh
                cue_sound.stop()
        if mouse.isPressedIn(sure) and made_risk_choice == False and made_sure_choice == False:
            # showing the selector on screen
            click_choice = t
            thisExp.addData('click_choice', click_choice)
            selector_sure.opacity = 1
            reward.opacity = 1
            made_sure_choice = True
            # saving choice data
            thisExp.addData('risk_choice', 0)
            score = sure_amount
            total = total + score
            thisExp.addData('score', sure_amount)
        elif mouse.isPressedIn(risk) and made_risk_choice == False and made_sure_choice == False:
            # showing the selector on screen
            click_choice = t
            thisExp.addData('click_choice', click_choice)
            selector_risk.opacity = 1
            reward.opacity = 1
            made_risk_choice = True
            # saving choice data
            thisExp.addData('risk_choice', 1)
            score = risk_amount * risk_outcome
            total = total + score
            thisExp.addData('score', score)
        elif made_risk_choice == True or made_sure_choice == True:
            if mouse.isPressedIn(reward):
                # removing selector from choice ports
                click_reward = t
                thisExp.addData('click_reward', click_reward)
                selector_risk.opacity = 0
                selector_sure.opacity = 0
                selector_reward.opacity = 1
                # win.flip()
                # adding a wait duration of 0.5 second before ending the routine
                clock.reset()
                # wait_duration = 0.5
                while clock.getTime() < 0.5:
                    # do nothing
                    continueRoutine = True
                continueRoutine = False
        
        # *mouse* updates
        if mouse.status == NOT_STARTED and t >= 2-frameTolerance:
            # keep track of start time/frame for later
            mouse.frameNStart = frameN  # exact frame index
            mouse.tStart = t  # local t and not account for scr refresh
            mouse.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(mouse, 'tStartRefresh')  # time at next scr refresh
            mouse.status = STARTED
            mouse.mouseClock.reset()
            prevButtonState = mouse.getPressed()  # if button is down already this ISN'T a new click
        if mouse.status == STARTED:  # only update if started and not finished!
            buttons = mouse.getPressed()
            if buttons != prevButtonState:  # button state changed?
                prevButtonState = buttons
                if sum(buttons) > 0:  # state changed to a new click
                    # check if the mouse was inside our 'clickable' objects
                    gotValidClick = False
                    for obj in [sure, risk, reward]:
                        if obj.contains(mouse):
                            gotValidClick = True
                            mouse.clicked_name.append(obj.name)
                    x, y = mouse.getPos()
                    mouse.x.append(x)
                    mouse.y.append(y)
                    buttons = mouse.getPressed()
                    mouse.leftButton.append(buttons[0])
                    mouse.midButton.append(buttons[1])
                    mouse.rightButton.append(buttons[2])
                    mouse.time.append(mouse.mouseClock.getTime())
        
        # *sure* updates
        if sure.status == NOT_STARTED and tThisFlip >= 2-frameTolerance:
            # keep track of start time/frame for later
            sure.frameNStart = frameN  # exact frame index
            sure.tStart = t  # local t and not account for scr refresh
            sure.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(sure, 'tStartRefresh')  # time at next scr refresh
            sure.setAutoDraw(True)
        
        # *risk* updates
        if risk.status == NOT_STARTED and tThisFlip >= 2-frameTolerance:
            # keep track of start time/frame for later
            risk.frameNStart = frameN  # exact frame index
            risk.tStart = t  # local t and not account for scr refresh
            risk.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(risk, 'tStartRefresh')  # time at next scr refresh
            risk.setAutoDraw(True)
        
        # *reward* updates
        if reward.status == NOT_STARTED and tThisFlip >= 2-frameTolerance:
            # keep track of start time/frame for later
            reward.frameNStart = frameN  # exact frame index
            reward.tStart = t  # local t and not account for scr refresh
            reward.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(reward, 'tStartRefresh')  # time at next scr refresh
            reward.setAutoDraw(True)
        
        # *selector_risk* updates
        if selector_risk.status == NOT_STARTED and tThisFlip >= 2-frameTolerance:
            # keep track of start time/frame for later
            selector_risk.frameNStart = frameN  # exact frame index
            selector_risk.tStart = t  # local t and not account for scr refresh
            selector_risk.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(selector_risk, 'tStartRefresh')  # time at next scr refresh
            selector_risk.setAutoDraw(True)
        
        # *selector_sure* updates
        if selector_sure.status == NOT_STARTED and tThisFlip >= 2-frameTolerance:
            # keep track of start time/frame for later
            selector_sure.frameNStart = frameN  # exact frame index
            selector_sure.tStart = t  # local t and not account for scr refresh
            selector_sure.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(selector_sure, 'tStartRefresh')  # time at next scr refresh
            selector_sure.setAutoDraw(True)
        
        # *selector_reward* updates
        if selector_reward.status == NOT_STARTED and tThisFlip >= 2-frameTolerance:
            # keep track of start time/frame for later
            selector_reward.frameNStart = frameN  # exact frame index
            selector_reward.tStart = t  # local t and not account for scr refresh
            selector_reward.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(selector_reward, 'tStartRefresh')  # time at next scr refresh
            selector_reward.setAutoDraw(True)
        
        # check for quit (typically the Esc key)
        if endExpNow or defaultKeyboard.getKeys(keyList=["escape"]):
            core.quit()
        
        # check if all components have finished
        if not continueRoutine:  # a component has requested a forced-end of Routine
            break
        continueRoutine = False  # will revert to True if at least one component still running
        for thisComponent in free_choice_clickComponents:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # -------Ending Routine "free_choice_click"-------
    for thisComponent in free_choice_clickComponents:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    trials.addData('cross.started', cross.tStartRefresh)
    trials.addData('cross.stopped', cross.tStopRefresh)
    cue_sound.stop()  # ensure sound has stopped at end of routine
    trials.addData('cue_sound.started', cue_sound.tStartRefresh)
    trials.addData('cue_sound.stopped', cue_sound.tStopRefresh)
    # saving total data
    thisExp.addData('fixcross_start', cross.tStartRefresh)
    thisExp.addData('cuesound_start', cue_sound.tStartRefresh)
    thisExp.addData('stimuli_start', sure.tStartRefresh)
    thisExp.addData('total', total)
    
    # store data for trials (TrialHandler)
    trials.addData('mouse.x', mouse.x)
    trials.addData('mouse.y', mouse.y)
    trials.addData('mouse.leftButton', mouse.leftButton)
    trials.addData('mouse.midButton', mouse.midButton)
    trials.addData('mouse.rightButton', mouse.rightButton)
    trials.addData('mouse.time', mouse.time)
    trials.addData('mouse.clicked_name', mouse.clicked_name)
    trials.addData('mouse.started', mouse.tStart)
    trials.addData('mouse.stopped', mouse.tStop)
    trials.addData('sure.started', sure.tStartRefresh)
    trials.addData('sure.stopped', sure.tStopRefresh)
    trials.addData('risk.started', risk.tStartRefresh)
    trials.addData('risk.stopped', risk.tStopRefresh)
    trials.addData('reward.started', reward.tStartRefresh)
    trials.addData('reward.stopped', reward.tStopRefresh)
    trials.addData('selector_risk.started', selector_risk.tStartRefresh)
    trials.addData('selector_risk.stopped', selector_risk.tStopRefresh)
    trials.addData('selector_sure.started', selector_sure.tStartRefresh)
    trials.addData('selector_sure.stopped', selector_sure.tStopRefresh)
    trials.addData('selector_reward.started', selector_reward.tStartRefresh)
    trials.addData('selector_reward.stopped', selector_reward.tStopRefresh)
    # the Routine "free_choice_click" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # ------Prepare to start Routine "reward_screen"-------
    # update component parameters for each repeat
    coin_r.setSize(coin_risk_size)
    coin_r.setImage(coin_risk)
    coin_s.setImage(coin_sure)
    risk_circle.setImage(reward_circle)
    sure_sound.setSound('sounds/reward-3.wav', secs=2.75, hamming=True)
    sure_sound.setVolume(0, log=False)
    risk_sound.setSound(risk_reward_sound, secs=2.75, hamming=True)
    risk_sound.setVolume(0, log=False)
    risk_circle.opacity = 0
    sure_circle.opacity = 0
    coin_bag.opacity = 0
    coin_r.opacity = 0
    coin_s.opacity = 0
    if made_risk_choice: 
        risk_circle.opacity = 1
        if score != 0:
            coin_r.opacity = 1
            coin_bag.opacity = 1
            risk_sound.setVolume(1)
            risk_sound.play()
    else: 
        sure_circle.opacity = 1
        coin_s.opacity = 1
        coin_bag.opacity = 1
        sure_sound.setVolume(1)
        sure_sound.play()
    # keep track of which components have finished
    reward_screenComponents = [coin_r, coin_s, coin_bag, sure_circle, risk_circle, sure_sound, risk_sound]
    for thisComponent in reward_screenComponents:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    reward_screenClock.reset(-_timeToFirstFrame)  # t0 is time of first possible flip
    frameN = -1
    continueRoutine = True
    
    # -------Run Routine "reward_screen"-------
    while continueRoutine:
        # get current time
        t = reward_screenClock.getTime()
        tThisFlip = win.getFutureFlipTime(clock=reward_screenClock)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *coin_r* updates
        if coin_r.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            coin_r.frameNStart = frameN  # exact frame index
            coin_r.tStart = t  # local t and not account for scr refresh
            coin_r.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(coin_r, 'tStartRefresh')  # time at next scr refresh
            coin_r.setAutoDraw(True)
        
        # *coin_s* updates
        if coin_s.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            coin_s.frameNStart = frameN  # exact frame index
            coin_s.tStart = t  # local t and not account for scr refresh
            coin_s.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(coin_s, 'tStartRefresh')  # time at next scr refresh
            coin_s.setAutoDraw(True)
        
        # *coin_bag* updates
        if coin_bag.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            coin_bag.frameNStart = frameN  # exact frame index
            coin_bag.tStart = t  # local t and not account for scr refresh
            coin_bag.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(coin_bag, 'tStartRefresh')  # time at next scr refresh
            coin_bag.setAutoDraw(True)
        
        # *sure_circle* updates
        if sure_circle.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            sure_circle.frameNStart = frameN  # exact frame index
            sure_circle.tStart = t  # local t and not account for scr refresh
            sure_circle.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(sure_circle, 'tStartRefresh')  # time at next scr refresh
            sure_circle.setAutoDraw(True)
        
        # *risk_circle* updates
        if risk_circle.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            risk_circle.frameNStart = frameN  # exact frame index
            risk_circle.tStart = t  # local t and not account for scr refresh
            risk_circle.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(risk_circle, 'tStartRefresh')  # time at next scr refresh
            risk_circle.setAutoDraw(True)
        # start/stop sure_sound
        if sure_sound.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            sure_sound.frameNStart = frameN  # exact frame index
            sure_sound.tStart = t  # local t and not account for scr refresh
            sure_sound.tStartRefresh = tThisFlipGlobal  # on global time
            sure_sound.play(when=win)  # sync with win flip
        if sure_sound.status == STARTED:
            # is it time to stop? (based on global clock, using actual start)
            if tThisFlipGlobal > sure_sound.tStartRefresh + 2.75-frameTolerance:
                # keep track of stop time/frame for later
                sure_sound.tStop = t  # not accounting for scr refresh
                sure_sound.frameNStop = frameN  # exact frame index
                win.timeOnFlip(sure_sound, 'tStopRefresh')  # time at next scr refresh
                sure_sound.stop()
        # start/stop risk_sound
        if risk_sound.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            risk_sound.frameNStart = frameN  # exact frame index
            risk_sound.tStart = t  # local t and not account for scr refresh
            risk_sound.tStartRefresh = tThisFlipGlobal  # on global time
            risk_sound.play(when=win)  # sync with win flip
        if risk_sound.status == STARTED:
            # is it time to stop? (based on global clock, using actual start)
            if tThisFlipGlobal > risk_sound.tStartRefresh + 2.75-frameTolerance:
                # keep track of stop time/frame for later
                risk_sound.tStop = t  # not accounting for scr refresh
                risk_sound.frameNStop = frameN  # exact frame index
                win.timeOnFlip(risk_sound, 'tStopRefresh')  # time at next scr refresh
                risk_sound.stop()
        if risk_sound.status == FINISHED:
            continueRoutine = False
        elif sure_sound.status == FINISHED:
            continueRoutine = False
        
        # check for quit (typically the Esc key)
        if endExpNow or defaultKeyboard.getKeys(keyList=["escape"]):
            core.quit()
        
        # check if all components have finished
        if not continueRoutine:  # a component has requested a forced-end of Routine
            break
        continueRoutine = False  # will revert to True if at least one component still running
        for thisComponent in reward_screenComponents:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # -------Ending Routine "reward_screen"-------
    for thisComponent in reward_screenComponents:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    trials.addData('coin_r.started', coin_r.tStartRefresh)
    trials.addData('coin_r.stopped', coin_r.tStopRefresh)
    trials.addData('coin_s.started', coin_s.tStartRefresh)
    trials.addData('coin_s.stopped', coin_s.tStopRefresh)
    trials.addData('coin_bag.started', coin_bag.tStartRefresh)
    trials.addData('coin_bag.stopped', coin_bag.tStopRefresh)
    trials.addData('sure_circle.started', sure_circle.tStartRefresh)
    trials.addData('sure_circle.stopped', sure_circle.tStopRefresh)
    trials.addData('risk_circle.started', risk_circle.tStartRefresh)
    trials.addData('risk_circle.stopped', risk_circle.tStopRefresh)
    sure_sound.stop()  # ensure sound has stopped at end of routine
    trials.addData('sure_sound.started', sure_sound.tStartRefresh)
    trials.addData('sure_sound.stopped', sure_sound.tStopRefresh)
    risk_sound.stop()  # ensure sound has stopped at end of routine
    trials.addData('risk_sound.started', risk_sound.tStartRefresh)
    trials.addData('risk_sound.stopped', risk_sound.tStopRefresh)
    thisExp.addData('reward_start', sure_circle.tStartRefresh)
    # the Routine "reward_screen" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    thisExp.nextEntry()
    
# completed 1 repeats of 'trials'


# ------Prepare to start Routine "total_score"-------
routineTimer.add(5.000000)
# update component parameters for each repeat
scoreText=u"This is the end of the experiment. \n\nYou earned %2.f coins\n\nThank you for your participation!" %total
totalScoretext.setText(scoreText)
# keep track of which components have finished
total_scoreComponents = [totalScoretext]
for thisComponent in total_scoreComponents:
    thisComponent.tStart = None
    thisComponent.tStop = None
    thisComponent.tStartRefresh = None
    thisComponent.tStopRefresh = None
    if hasattr(thisComponent, 'status'):
        thisComponent.status = NOT_STARTED
# reset timers
t = 0
_timeToFirstFrame = win.getFutureFlipTime(clock="now")
total_scoreClock.reset(-_timeToFirstFrame)  # t0 is time of first possible flip
frameN = -1
continueRoutine = True

# -------Run Routine "total_score"-------
while continueRoutine and routineTimer.getTime() > 0:
    # get current time
    t = total_scoreClock.getTime()
    tThisFlip = win.getFutureFlipTime(clock=total_scoreClock)
    tThisFlipGlobal = win.getFutureFlipTime(clock=None)
    frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
    # update/draw components on each frame
    
    # *totalScoretext* updates
    if totalScoretext.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
        # keep track of start time/frame for later
        totalScoretext.frameNStart = frameN  # exact frame index
        totalScoretext.tStart = t  # local t and not account for scr refresh
        totalScoretext.tStartRefresh = tThisFlipGlobal  # on global time
        win.timeOnFlip(totalScoretext, 'tStartRefresh')  # time at next scr refresh
        totalScoretext.setAutoDraw(True)
    if totalScoretext.status == STARTED:
        # is it time to stop? (based on global clock, using actual start)
        if tThisFlipGlobal > totalScoretext.tStartRefresh + 5.0-frameTolerance:
            # keep track of stop time/frame for later
            totalScoretext.tStop = t  # not accounting for scr refresh
            totalScoretext.frameNStop = frameN  # exact frame index
            win.timeOnFlip(totalScoretext, 'tStopRefresh')  # time at next scr refresh
            totalScoretext.setAutoDraw(False)
    
    # check for quit (typically the Esc key)
    if endExpNow or defaultKeyboard.getKeys(keyList=["escape"]):
        core.quit()
    
    # check if all components have finished
    if not continueRoutine:  # a component has requested a forced-end of Routine
        break
    continueRoutine = False  # will revert to True if at least one component still running
    for thisComponent in total_scoreComponents:
        if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
            continueRoutine = True
            break  # at least one component has not yet finished
    
    # refresh the screen
    if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
        win.flip()

# -------Ending Routine "total_score"-------
for thisComponent in total_scoreComponents:
    if hasattr(thisComponent, "setAutoDraw"):
        thisComponent.setAutoDraw(False)
thisExp.addData('totalscore_start', totalScoretext.tStartRefresh)
thisExp.addData('totalScoretext.started', totalScoretext.tStartRefresh)
thisExp.addData('totalScoretext.stopped', totalScoretext.tStopRefresh)

# Flip one final time so any remaining win.callOnFlip() 
# and win.timeOnFlip() tasks get executed before quitting
win.flip()

# these shouldn't be strictly necessary (should auto-save)
thisExp.saveAsWideText(filename+'.csv')
thisExp.saveAsPickle(filename)
logging.flush()
# make sure everything is closed down
thisExp.abort()  # or data files will save again on exit
win.close()
core.quit()
