/************** 
 * Riskv Test *
 **************/

import { PsychoJS } from 'https://pavlovia.org/lib/core-3.2.js';
import * as core from 'https://pavlovia.org/lib/core-3.2.js';
import { TrialHandler } from 'https://pavlovia.org/lib/data-3.2.js';
import { Scheduler } from 'https://pavlovia.org/lib/util-3.2.js';
import * as util from 'https://pavlovia.org/lib/util-3.2.js';
import * as visual from 'https://pavlovia.org/lib/visual-3.2.js';
import { Sound } from 'https://pavlovia.org/lib/sound-3.2.js';

// init psychoJS:
var psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color([0, 0, 0]),
  units: 'height',
  waitBlanking: true
});

// store info about the experiment session:
let expName = 'riskv';  // from the Builder filename that created this script
let expInfo = {'participant': '', 'session': '001'};

// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); }, flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(consentRoutineBegin);
flowScheduler.add(consentRoutineEachFrame);
flowScheduler.add(consentRoutineEnd);
flowScheduler.add(consent_2RoutineBegin);
flowScheduler.add(consent_2RoutineEachFrame);
flowScheduler.add(consent_2RoutineEnd);
flowScheduler.add(consent_3RoutineBegin);
flowScheduler.add(consent_3RoutineEachFrame);
flowScheduler.add(consent_3RoutineEnd);
flowScheduler.add(consent_agreeRoutineBegin);
flowScheduler.add(consent_agreeRoutineEachFrame);
flowScheduler.add(consent_agreeRoutineEnd);
flowScheduler.add(instructionsRoutineBegin);
flowScheduler.add(instructionsRoutineEachFrame);
flowScheduler.add(instructionsRoutineEnd);
flowScheduler.add(instructions_continueRoutineBegin);
flowScheduler.add(instructions_continueRoutineEachFrame);
flowScheduler.add(instructions_continueRoutineEnd);
flowScheduler.add(instructions_continue_2RoutineBegin);
flowScheduler.add(instructions_continue_2RoutineEachFrame);
flowScheduler.add(instructions_continue_2RoutineEnd);
const trialsLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(trialsLoopBegin, trialsLoopScheduler);
flowScheduler.add(trialsLoopScheduler);
flowScheduler.add(trialsLoopEnd);
flowScheduler.add(total_scoreRoutineBegin);
flowScheduler.add(total_scoreRoutineEachFrame);
flowScheduler.add(total_scoreRoutineEnd);
flowScheduler.add(quitPsychoJS, '', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, '', false);

psychoJS.start({expName, expInfo});

var frameDur;
function updateInfo() {
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '3.2.4';
  expInfo['OS'] = window.navigator.platform;

  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0/Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0/60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  psychoJS.setRedirectUrls(('https://nyu-paid-psych.sona-systems.com/webstudy_credit.aspx?experiment_id=300&credit_token=45ef0967559146e9b3c33792f99add5b&survey_code=' + expInfo['participant']), '');

  return Scheduler.Event.NEXT;
}

var consentClock;
var consent_img;
var consent_move;
var keypress_continue;
var consent_2Clock;
var consent_img_2;
var consent_move_2;
var keypress_continue_2;
var consent_3Clock;
var consent_img_3;
var consent_move_3;
var keypress_continue_3;
var consent_agreeClock;
var consent_img_agree;
var consent_agreepress;
var keypress_agree;
var instructionsClock;
var instruction;
var instr_key_resp;
var instructions_continueClock;
var instruction_continue;
var instr_c_key_resp;
var riskx0;
var surex0;
var instructions_continue_2Clock;
var instruction_continue_2;
var instr_c2_key_resp;
var surex;
var riskx;
var free_choice_clickClock;
var cross;
var total;
var n1;
var n2;
var score1;
var score2;
var mytrialN;
var clock;
var mouse;
var sure;
var risk;
var reward;
var selector_risk;
var selector_sure;
var selector_reward;
var total_scoreClock;
var totalScoretext;
var globalClock;
var routineTimer;
var instr_start; // added for global timing
var instr_c_start;
var instr_c2_start;
var fixcross_start;
var stimuli_start;
var totalscore_start;

function experimentInit() {
  // Initialize components for Routine "consent"
  consentClock = new util.Clock();
  consent_img = new visual.ImageStim({
    win : psychoJS.window,
    name : 'consent_img', units : undefined, 
    image : 'images/003-2015_onlineconsent_1.png', mask : undefined,
    ori : 0, pos : [0, 0], size : [1.2, 0.8],
    color : new util.Color([1, 1, 1]), opacity : 1,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : 0.0 
  });
  consent_move = new core.Keyboard({psychoJS, clock: new util.Clock(), waitForStart: true});
  
  keypress_continue = new visual.TextStim({
    win: psychoJS.window,
    name: 'keypress_continue',
    text: 'Press the spacebar to continue',
    font: 'Arial',
    units : undefined, 
    pos: [0, (- 0.42)], height: 0.03,  wrapWidth: undefined, ori: 0,
    color: new util.Color('white'),  opacity: 1,
    depth: -2.0 
  });
  
  // Initialize components for Routine "consent_2"
  consent_2Clock = new util.Clock();
  consent_img_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'consent_img_2', units : undefined, 
    image : 'images/003-2015_onlineconsent_2.png', mask : undefined,
    ori : 0, pos : [0, 0], size : [1.2, 0.65],
    color : new util.Color([1, 1, 1]), opacity : 1,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : 0.0 
  });
  consent_move_2 = new core.Keyboard({psychoJS, clock: new util.Clock(), waitForStart: true});
  
  keypress_continue_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'keypress_continue_2',
    text: 'Press the spacebar to continue',
    font: 'Arial',
    units : undefined, 
    pos: [0, (- 0.42)], height: 0.03,  wrapWidth: undefined, ori: 0,
    color: new util.Color('white'),  opacity: 1,
    depth: -2.0 
  });
  
  // Initialize components for Routine "consent_3"
  consent_3Clock = new util.Clock();
  consent_img_3 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'consent_img_3', units : undefined, 
    image : 'images/003-2015_onlineconsent_3.png', mask : undefined,
    ori : 0, pos : [0, 0], size : [1.2, 0.75],
    color : new util.Color([1, 1, 1]), opacity : 1,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : 0.0 
  });
  consent_move_3 = new core.Keyboard({psychoJS, clock: new util.Clock(), waitForStart: true});
  
  keypress_continue_3 = new visual.TextStim({
    win: psychoJS.window,
    name: 'keypress_continue_3',
    text: 'Press the spacebar to continue',
    font: 'Arial',
    units : undefined, 
    pos: [0, (- 0.42)], height: 0.03,  wrapWidth: undefined, ori: 0,
    color: new util.Color('white'),  opacity: 1,
    depth: -2.0 
  });
  
  // Initialize components for Routine "consent_agree"
  consent_agreeClock = new util.Clock();
  consent_img_agree = new visual.ImageStim({
    win : psychoJS.window,
    name : 'consent_img_agree', units : undefined, 
    image : undefined, mask : undefined,
    ori : 0, pos : [0, 0], size : [1.2, 0.65],
    color : new util.Color([1, 1, 1]), opacity : 1,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : 0.0 
  });
  consent_agreepress = new core.Keyboard({psychoJS, clock: new util.Clock(), waitForStart: true});
  
  keypress_agree = new visual.TextStim({
    win: psychoJS.window,
    name: 'keypress_agree',
    text: 'Press the spacebar to agree to participate\nor \nPress the esc to exit',
    font: 'Arial',
    units : undefined, 
    pos: [0, (- 0.42)], height: 0.03,  wrapWidth: undefined, ori: 0,
    color: new util.Color('white'),  opacity: 1,
    depth: -2.0 
  });
  
  // Initialize components for Routine "instructions"
  instructionsClock = new util.Clock();
  instruction = new visual.TextStim({
    win: psychoJS.window,
    name: 'instruction',
    text: 'Welcome Everyone!\n\nYou should know that everyone here has been recruited in the same way. \nAlso there is no deception \ninvolved in this experiment. \nEverything that we tell you is true. \nThis is the standard practice in economics.\n\nPress the spacebar to continue.',
    font: 'Arial',
    units : undefined, 
    pos: [0, 0], height: 0.05,  wrapWidth: undefined, ori: 0,
    color: new util.Color('white'),  opacity: 1,
    depth: 0.0 
  });
  
  instr_key_resp = new core.Keyboard({psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "instructions_continue"
  instructions_continueClock = new util.Clock();
  instruction_continue = new visual.TextStim({
    win: psychoJS.window,
    name: 'instruction_continue',
    text: 'We would like you to play the game and earn coins.\n\nIf you select the blue circle,\nyou earn coins written on the circle for sure.\nIf you select the yellow&black circle,\nyou can earn coins written on the yellow slice \nof the circle or get zero. \nAfter selection, press white circle to confirm your choice.\n\nThe chance to get coins from yellow&black circle is dependent on the relative size of the yellow slice.\nIn the picture, winning 15 coins is twice as likely, \nsince the yellow slice is twice as big as the black slice.\nPress the spacebar to continue.',
    font: 'Arial',
    units : undefined, 
    pos: [0, 0], height: 0.04,  wrapWidth: undefined, ori: 0,
    color: new util.Color('white'),  opacity: 1,
    depth: 0.0 
  });
  
  instr_c_key_resp = new core.Keyboard({psychoJS, clock: new util.Clock(), waitForStart: true});
  
  riskx0 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'riskx0', units : undefined, 
    image : 'images/riskbet-0.66-15.png', mask : undefined,
    ori : 0, pos : [0.2, (- 0.4)], size : [0.1, 0.1],
    color : new util.Color([1, 1, 1]), opacity : 0.7,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -3.0 
  });
  surex0 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'surex0', units : undefined, 
    image : 'images/surebet6.png', mask : undefined,
    ori : 0, pos : [(- 0.2), (- 0.4)], size : [0.1, 0.1],
    color : new util.Color([1, 1, 1]), opacity : 0.7,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -4.0 
  });
  // Initialize components for Routine "instructions_continue_2"
  instructions_continue_2Clock = new util.Clock();
  instruction_continue_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'instruction_continue_2',
    text: 'During the experiment, \nthe choices you make will be recorded. \nAt the end of the experiment two trials \nwill be selected randomly \nand your choice on those trials will be fulfilled. \n\nFor example, the randomly selected trial \nis in the picture.\nIf you chose yellow&black circle, \nthen the system will decide, \nwhether you get 15 coins or get 0. \nIf you chose blue circle you will receive 6 coins.\n\nPress the spacebar to start the game.',
    font: 'Arial',
    units : undefined, 
    pos: [0, 0], height: 0.04,  wrapWidth: undefined, ori: 0,
    color: new util.Color('white'),  opacity: 1,
    depth: 0.0 
  });
  
  instr_c2_key_resp = new core.Keyboard({psychoJS, clock: new util.Clock(), waitForStart: true});
  
  surex = new visual.ImageStim({
    win : psychoJS.window,
    name : 'surex', units : undefined, 
    image : 'images/surebet6.png', mask : undefined,
    ori : 0, pos : [(- 0.2), (- 0.4)], size : [0.1, 0.1],
    color : new util.Color([1, 1, 1]), opacity : 0.7,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -3.0 
  });
  riskx = new visual.ImageStim({
    win : psychoJS.window,
    name : 'riskx', units : undefined, 
    image : 'images/riskbet-0.66-15.png', mask : undefined,
    ori : 0, pos : [0.2, (- 0.4)], size : [0.1, 0.1],
    color : new util.Color([1, 1, 1]), opacity : 0.7,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -4.0 
  });
  // Initialize components for Routine "free_choice_click"
  free_choice_clickClock = new util.Clock();
  cross = new visual.ImageStim({
    win : psychoJS.window,
    name : 'cross', units : undefined, 
    image : 'images/fix.png', mask : undefined,
    ori : 0, pos : [0, 0], size : [0.1, 0.1],
    color : new util.Color([1, 1, 1]), opacity : 1,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : 0.0 
  });
  total = 0;
  n1 = 59;
  n2 = 152;
  score1 = 999;
  score2 = 999;
  mytrialN = 0;
  clock = new util.Clock();
  
  mouse = new core.Mouse({
    win: psychoJS.window,
  });
  mouse.mouseClock = new util.Clock();
  sure = new visual.ImageStim({
    win : psychoJS.window,
    name : 'sure', units : undefined, 
    image : 'images/surebet6.png', mask : undefined,
    ori : 0, pos : [(- 0.3), 0], size : [0.2, 0.2],
    color : new util.Color([1, 1, 1]), opacity : 1,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -3.0 
  });
  risk = new visual.ImageStim({
    win : psychoJS.window,
    name : 'risk', units : undefined, 
    image : undefined, mask : undefined,
    ori : 0, pos : [0.3, 0], size : [0.2, 0.2],
    color : new util.Color([1, 1, 1]), opacity : 1,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -4.0 
  });
  reward = new visual.ImageStim({
    win : psychoJS.window,
    name : 'reward', units : undefined, 
    image : 'images/rewardport.png', mask : undefined,
    ori : 0, pos : [0, (- 0.3)], size : [0.2, 0.2],
    color : new util.Color([1, 1, 1]), opacity : 1,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -5.0 
  });
  selector_risk = new visual.ImageStim({
    win : psychoJS.window,
    name : 'selector_risk', units : undefined, 
    image : 'images/selector.png', mask : undefined,
    ori : 0, pos : [0.3, 0], size : [0.25, 0.25],
    color : new util.Color([1, 1, 1]), opacity : 0,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -6.0 
  });
  selector_sure = new visual.ImageStim({
    win : psychoJS.window,
    name : 'selector_sure', units : undefined, 
    image : 'images/selector.png', mask : undefined,
    ori : 0, pos : [(- 0.3), 0], size : [0.25, 0.25],
    color : new util.Color([1, 1, 1]), opacity : 0,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -7.0 
  });
  selector_reward = new visual.ImageStim({
    win : psychoJS.window,
    name : 'selector_reward', units : undefined, 
    image : 'images/selector.png', mask : undefined,
    ori : 0, pos : [0, (- 0.3)], size : [0.25, 0.25],
    color : new util.Color([1, 1, 1]), opacity : 0,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -8.0 
  });
  // Initialize components for Routine "total_score"
  total_scoreClock = new util.Clock();
  totalScoretext = new visual.TextStim({
    win: psychoJS.window,
    name: 'totalScoretext',
    text: 'default text',
    font: 'Arial',
    units : undefined, 
    pos: [0, 0], height: 0.06,  wrapWidth: undefined, ori: 0,
    color: new util.Color('white'),  opacity: 1,
    depth: -1.0 
  });
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}

var t;
var frameN;
var consentComponents;
function consentRoutineBegin() {
  //------Prepare to start Routine 'consent'-------
  t = 0;
  consentClock.reset(); // clock
  frameN = -1;
  // update component parameters for each repeat
  consent_move.keys = undefined;
  consent_move.rt = undefined;
  // keep track of which components have finished
  consentComponents = [];
  consentComponents.push(consent_img);
  consentComponents.push(consent_move);
  consentComponents.push(keypress_continue);
  
  for (const thisComponent of consentComponents)
    if ('status' in thisComponent)
      thisComponent.status = PsychoJS.Status.NOT_STARTED;
  
  return Scheduler.Event.NEXT;
}

var continueRoutine;
function consentRoutineEachFrame() {
  //------Loop for each frame of Routine 'consent'-------
  let continueRoutine = true; // until we're told otherwise
  // get current time
  t = consentClock.getTime();
  frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
  // update/draw components on each frame
  
  // *consent_img* updates
  if (t >= 0.0 && consent_img.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    consent_img.tStart = t;  // (not accounting for frame time here)
    consent_img.frameNStart = frameN;  // exact frame index
    consent_img.setAutoDraw(true);
  }

  
  // *consent_move* updates
  if (t >= 0 && consent_move.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    consent_move.tStart = t;  // (not accounting for frame time here)
    consent_move.frameNStart = frameN;  // exact frame index
    // keyboard checking is just starting
    psychoJS.window.callOnFlip(function() { consent_move.clock.reset(); });  // t=0 on next screen flip
    psychoJS.window.callOnFlip(function() { consent_move.start(); }); // start on screen flip
    psychoJS.window.callOnFlip(function() { consent_move.clearEvents(); });
  }

  if (consent_move.status === PsychoJS.Status.STARTED) {
    let theseKeys = consent_move.getKeys({keyList: ['space'], waitRelease: false});
    
    // check for quit:
    if (theseKeys.length > 0 && theseKeys[0].name === 'escape') {
      psychoJS.experiment.experimentEnded = true;
    }
    
    if (theseKeys.length > 0) {  // at least one key was pressed
      if (consent_move.keys === undefined) {  // then this was the first keypress
        consent_move.keys = theseKeys[0].name;  // just the first key pressed
        consent_move.rt = theseKeys[0].rt;
        // a response ends the routine
        continueRoutine = false;
      }
    }
  }
  
  
  // *keypress_continue* updates
  if (t >= 0.0 && keypress_continue.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    keypress_continue.tStart = t;  // (not accounting for frame time here)
    keypress_continue.frameNStart = frameN;  // exact frame index
    keypress_continue.setAutoDraw(true);
  }

  // check for quit (typically the Esc key)
  if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
    return psychoJS.quit('The [Escape] key was pressed. Goodbye!', false);
  }
  
  // check if the Routine should terminate
  if (!continueRoutine) {  // a component has requested a forced-end of Routine
    return Scheduler.Event.NEXT;
  }
  
  continueRoutine = false;  // reverts to True if at least one component still running
  for (const thisComponent of consentComponents)
    if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
      continueRoutine = true;
      break;
    }
  
  // refresh the screen if continuing
  if (continueRoutine) {
    return Scheduler.Event.FLIP_REPEAT;
  }
  else {
    return Scheduler.Event.NEXT;
  }
}


function consentRoutineEnd() {
  //------Ending Routine 'consent'-------
  for (const thisComponent of consentComponents) {
    if (typeof thisComponent.setAutoDraw === 'function') {
      thisComponent.setAutoDraw(false);
    }
  }
  psychoJS.experiment.addData('consent_move.keys', consent_move.keys);
  if (typeof consent_move.keys !== undefined) {  // we had a response
      psychoJS.experiment.addData('consent_move.rt', consent_move.rt);
      routineTimer.reset();
      }
  
  consent_move.stop();
  // the Routine "consent" was not non-slip safe, so reset the non-slip timer
  routineTimer.reset();
  
  return Scheduler.Event.NEXT;
}

var consent_2Components;
function consent_2RoutineBegin() {
  //------Prepare to start Routine 'consent_2'-------
  t = 0;
  consent_2Clock.reset(); // clock
  frameN = -1;
  // update component parameters for each repeat
  consent_move_2.keys = undefined;
  consent_move_2.rt = undefined;
  // keep track of which components have finished
  consent_2Components = [];
  consent_2Components.push(consent_img_2);
  consent_2Components.push(consent_move_2);
  consent_2Components.push(keypress_continue_2);
  
  for (const thisComponent of consent_2Components)
    if ('status' in thisComponent)
      thisComponent.status = PsychoJS.Status.NOT_STARTED;
  
  return Scheduler.Event.NEXT;
}


function consent_2RoutineEachFrame() {
  //------Loop for each frame of Routine 'consent_2'-------
  let continueRoutine = true; // until we're told otherwise
  // get current time
  t = consent_2Clock.getTime();
  frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
  // update/draw components on each frame
  
  // *consent_img_2* updates
  if (t >= 0.0 && consent_img_2.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    consent_img_2.tStart = t;  // (not accounting for frame time here)
    consent_img_2.frameNStart = frameN;  // exact frame index
    consent_img_2.setAutoDraw(true);
  }

  
  // *consent_move_2* updates
  if (t >= 0 && consent_move_2.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    consent_move_2.tStart = t;  // (not accounting for frame time here)
    consent_move_2.frameNStart = frameN;  // exact frame index
    // keyboard checking is just starting
    psychoJS.window.callOnFlip(function() { consent_move_2.clock.reset(); });  // t=0 on next screen flip
    psychoJS.window.callOnFlip(function() { consent_move_2.start(); }); // start on screen flip
    psychoJS.window.callOnFlip(function() { consent_move_2.clearEvents(); });
  }

  if (consent_move_2.status === PsychoJS.Status.STARTED) {
    let theseKeys = consent_move_2.getKeys({keyList: ['space'], waitRelease: false});
    
    // check for quit:
    if (theseKeys.length > 0 && theseKeys[0].name === 'escape') {
      psychoJS.experiment.experimentEnded = true;
    }
    
    if (theseKeys.length > 0) {  // at least one key was pressed
      if (consent_move_2.keys === undefined) {  // then this was the first keypress
        consent_move_2.keys = theseKeys[0].name;  // just the first key pressed
        consent_move_2.rt = theseKeys[0].rt;
        // a response ends the routine
        continueRoutine = false;
      }
    }
  }
  
  
  // *keypress_continue_2* updates
  if (t >= 0.0 && keypress_continue_2.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    keypress_continue_2.tStart = t;  // (not accounting for frame time here)
    keypress_continue_2.frameNStart = frameN;  // exact frame index
    keypress_continue_2.setAutoDraw(true);
  }

  // check for quit (typically the Esc key)
  if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
    return psychoJS.quit('The [Escape] key was pressed. Goodbye!', false);
  }
  
  // check if the Routine should terminate
  if (!continueRoutine) {  // a component has requested a forced-end of Routine
    return Scheduler.Event.NEXT;
  }
  
  continueRoutine = false;  // reverts to True if at least one component still running
  for (const thisComponent of consent_2Components)
    if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
      continueRoutine = true;
      break;
    }
  
  // refresh the screen if continuing
  if (continueRoutine) {
    return Scheduler.Event.FLIP_REPEAT;
  }
  else {
    return Scheduler.Event.NEXT;
  }
}


function consent_2RoutineEnd() {
  //------Ending Routine 'consent_2'-------
  for (const thisComponent of consent_2Components) {
    if (typeof thisComponent.setAutoDraw === 'function') {
      thisComponent.setAutoDraw(false);
    }
  }
  psychoJS.experiment.addData('consent_move_2.keys', consent_move_2.keys);
  if (typeof consent_move_2.keys !== undefined) {  // we had a response
      psychoJS.experiment.addData('consent_move_2.rt', consent_move_2.rt);
      routineTimer.reset();
      }
  
  consent_move_2.stop();
  // the Routine "consent_2" was not non-slip safe, so reset the non-slip timer
  routineTimer.reset();
  
  return Scheduler.Event.NEXT;
}

var consent_3Components;
function consent_3RoutineBegin() {
  //------Prepare to start Routine 'consent_3'-------
  t = 0;
  consent_3Clock.reset(); // clock
  frameN = -1;
  // update component parameters for each repeat
  consent_move_3.keys = undefined;
  consent_move_3.rt = undefined;
  // keep track of which components have finished
  consent_3Components = [];
  consent_3Components.push(consent_img_3);
  consent_3Components.push(consent_move_3);
  consent_3Components.push(keypress_continue_3);
  
  for (const thisComponent of consent_3Components)
    if ('status' in thisComponent)
      thisComponent.status = PsychoJS.Status.NOT_STARTED;
  
  return Scheduler.Event.NEXT;
}


function consent_3RoutineEachFrame() {
  //------Loop for each frame of Routine 'consent_3'-------
  let continueRoutine = true; // until we're told otherwise
  // get current time
  t = consent_3Clock.getTime();
  frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
  // update/draw components on each frame
  
  // *consent_img_3* updates
  if (t >= 0.0 && consent_img_3.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    consent_img_3.tStart = t;  // (not accounting for frame time here)
    consent_img_3.frameNStart = frameN;  // exact frame index
    consent_img_3.setAutoDraw(true);
  }

  
  // *consent_move_3* updates
  if (t >= 0 && consent_move_3.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    consent_move_3.tStart = t;  // (not accounting for frame time here)
    consent_move_3.frameNStart = frameN;  // exact frame index
    // keyboard checking is just starting
    psychoJS.window.callOnFlip(function() { consent_move_3.clock.reset(); });  // t=0 on next screen flip
    psychoJS.window.callOnFlip(function() { consent_move_3.start(); }); // start on screen flip
    psychoJS.window.callOnFlip(function() { consent_move_3.clearEvents(); });
  }

  if (consent_move_3.status === PsychoJS.Status.STARTED) {
    let theseKeys = consent_move_3.getKeys({keyList: ['space'], waitRelease: false});
    
    // check for quit:
    if (theseKeys.length > 0 && theseKeys[0].name === 'escape') {
      psychoJS.experiment.experimentEnded = true;
    }
    
    if (theseKeys.length > 0) {  // at least one key was pressed
      if (consent_move_3.keys === undefined) {  // then this was the first keypress
        consent_move_3.keys = theseKeys[0].name;  // just the first key pressed
        consent_move_3.rt = theseKeys[0].rt;
        // a response ends the routine
        continueRoutine = false;
      }
    }
  }
  
  
  // *keypress_continue_3* updates
  if (t >= 0.0 && keypress_continue_3.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    keypress_continue_3.tStart = t;  // (not accounting for frame time here)
    keypress_continue_3.frameNStart = frameN;  // exact frame index
    keypress_continue_3.setAutoDraw(true);
  }

  // check for quit (typically the Esc key)
  if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
    return psychoJS.quit('The [Escape] key was pressed. Goodbye!', false);
  }
  
  // check if the Routine should terminate
  if (!continueRoutine) {  // a component has requested a forced-end of Routine
    return Scheduler.Event.NEXT;
  }
  
  continueRoutine = false;  // reverts to True if at least one component still running
  for (const thisComponent of consent_3Components)
    if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
      continueRoutine = true;
      break;
    }
  
  // refresh the screen if continuing
  if (continueRoutine) {
    return Scheduler.Event.FLIP_REPEAT;
  }
  else {
    return Scheduler.Event.NEXT;
  }
}


function consent_3RoutineEnd() {
  //------Ending Routine 'consent_3'-------
  for (const thisComponent of consent_3Components) {
    if (typeof thisComponent.setAutoDraw === 'function') {
      thisComponent.setAutoDraw(false);
    }
  }
  psychoJS.experiment.addData('consent_move_3.keys', consent_move_3.keys);
  if (typeof consent_move_3.keys !== undefined) {  // we had a response
      psychoJS.experiment.addData('consent_move_3.rt', consent_move_3.rt);
      routineTimer.reset();
      }
  
  consent_move_3.stop();
  // the Routine "consent_3" was not non-slip safe, so reset the non-slip timer
  routineTimer.reset();
  
  return Scheduler.Event.NEXT;
}

var consent_agreeComponents;
function consent_agreeRoutineBegin() {
  //------Prepare to start Routine 'consent_agree'-------
  t = 0;
  consent_agreeClock.reset(); // clock
  frameN = -1;
  // update component parameters for each repeat
  consent_img_agree.setImage('images/003-2015_onlineconsent_4.png');
  consent_agreepress.keys = undefined;
  consent_agreepress.rt = undefined;
  // keep track of which components have finished
  consent_agreeComponents = [];
  consent_agreeComponents.push(consent_img_agree);
  consent_agreeComponents.push(consent_agreepress);
  consent_agreeComponents.push(keypress_agree);
  
  for (const thisComponent of consent_agreeComponents)
    if ('status' in thisComponent)
      thisComponent.status = PsychoJS.Status.NOT_STARTED;
  
  return Scheduler.Event.NEXT;
}


function consent_agreeRoutineEachFrame() {
  //------Loop for each frame of Routine 'consent_agree'-------
  let continueRoutine = true; // until we're told otherwise
  // get current time
  t = consent_agreeClock.getTime();
  frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
  // update/draw components on each frame
  
  // *consent_img_agree* updates
  if (t >= 0.0 && consent_img_agree.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    consent_img_agree.tStart = t;  // (not accounting for frame time here)
    consent_img_agree.frameNStart = frameN;  // exact frame index
    consent_img_agree.setAutoDraw(true);
  }

  
  // *consent_agreepress* updates
  if (t >= 0 && consent_agreepress.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    consent_agreepress.tStart = t;  // (not accounting for frame time here)
    consent_agreepress.frameNStart = frameN;  // exact frame index
    // keyboard checking is just starting
    psychoJS.window.callOnFlip(function() { consent_agreepress.clock.reset(); });  // t=0 on next screen flip
    psychoJS.window.callOnFlip(function() { consent_agreepress.start(); }); // start on screen flip
  }

  if (consent_agreepress.status === PsychoJS.Status.STARTED) {
    let theseKeys = consent_agreepress.getKeys({keyList: ['space'], waitRelease: false});
    
    // check for quit:
    if (theseKeys.length > 0 && theseKeys[0].name === 'escape') {
      psychoJS.experiment.experimentEnded = true;
    }
    
    if (theseKeys.length > 0) {  // at least one key was pressed
      if (consent_agreepress.keys === undefined) {  // then this was the first keypress
        consent_agreepress.keys = theseKeys[0].name;  // just the first key pressed
        consent_agreepress.rt = theseKeys[0].rt;
        // a response ends the routine
        continueRoutine = false;
      }
    }
  }
  
  
  // *keypress_agree* updates
  if (t >= 0.0 && keypress_agree.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    keypress_agree.tStart = t;  // (not accounting for frame time here)
    keypress_agree.frameNStart = frameN;  // exact frame index
    keypress_agree.setAutoDraw(true);
  }

  // check for quit (typically the Esc key)
  if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
    return psychoJS.quit('The [Escape] key was pressed. Goodbye!', false);
  }
  
  // check if the Routine should terminate
  if (!continueRoutine) {  // a component has requested a forced-end of Routine
    return Scheduler.Event.NEXT;
  }
  
  continueRoutine = false;  // reverts to True if at least one component still running
  for (const thisComponent of consent_agreeComponents)
    if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
      continueRoutine = true;
      break;
    }
  
  // refresh the screen if continuing
  if (continueRoutine) {
    return Scheduler.Event.FLIP_REPEAT;
  }
  else {
    return Scheduler.Event.NEXT;
  }
}


function consent_agreeRoutineEnd() {
  //------Ending Routine 'consent_agree'-------
  for (const thisComponent of consent_agreeComponents) {
    if (typeof thisComponent.setAutoDraw === 'function') {
      thisComponent.setAutoDraw(false);
    }
  }
  psychoJS.experiment.addData('consent_agreepress.keys', consent_agreepress.keys);
  if (typeof consent_agreepress.keys !== undefined) {  // we had a response
      psychoJS.experiment.addData('consent_agreepress.rt', consent_agreepress.rt);
      routineTimer.reset();
      }
  
  consent_agreepress.stop();
  // the Routine "consent_agree" was not non-slip safe, so reset the non-slip timer
  routineTimer.reset();
  
  return Scheduler.Event.NEXT;
}

var instructionsComponents;
function instructionsRoutineBegin() {
  //------Prepare to start Routine 'instructions'-------
  instr_start = globalClock.getTime();
  t = 0;
  instructionsClock.reset(); // clock
  frameN = -1;
  // update component parameters for each repeat
  instr_key_resp.keys = undefined;
  instr_key_resp.rt = undefined;
  // keep track of which components have finished
  instructionsComponents = [];
  instructionsComponents.push(instruction);
  instructionsComponents.push(instr_key_resp);
  
  for (const thisComponent of instructionsComponents)
    if ('status' in thisComponent)
      thisComponent.status = PsychoJS.Status.NOT_STARTED;
  
  return Scheduler.Event.NEXT;
}


function instructionsRoutineEachFrame() {
  //------Loop for each frame of Routine 'instructions'-------
  let continueRoutine = true; // until we're told otherwise
  // get current time
  t = instructionsClock.getTime();
  frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
  // update/draw components on each frame
  
  // *instruction* updates
  if (t >= 0.0 && instruction.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    instruction.tStart = t;  // (not accounting for frame time here)
    instruction.frameNStart = frameN;  // exact frame index
    instruction.setAutoDraw(true);
  }

  
  // *instr_key_resp* updates
  if (t >= 0.0 && instr_key_resp.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    instr_key_resp.tStart = t;  // (not accounting for frame time here)
    instr_key_resp.frameNStart = frameN;  // exact frame index
    // keyboard checking is just starting
    psychoJS.window.callOnFlip(function() { instr_key_resp.clock.reset(); });  // t=0 on next screen flip
    psychoJS.window.callOnFlip(function() { instr_key_resp.start(); }); // start on screen flip
    psychoJS.window.callOnFlip(function() { instr_key_resp.clearEvents(); });
  }

  if (instr_key_resp.status === PsychoJS.Status.STARTED) {
    let theseKeys = instr_key_resp.getKeys({keyList: ['space'], waitRelease: false});
    
    // check for quit:
    if (theseKeys.length > 0 && theseKeys[0].name === 'escape') {
      psychoJS.experiment.experimentEnded = true;
    }
    
    if (theseKeys.length > 0) {  // at least one key was pressed
      if (instr_key_resp.keys === undefined) {  // then this was the first keypress
        instr_key_resp.keys = theseKeys[0].name;  // just the first key pressed
        instr_key_resp.rt = theseKeys[0].rt;
        // a response ends the routine
        continueRoutine = false;
      }
    }
  }
  
  // check for quit (typically the Esc key)
  if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
    return psychoJS.quit('The [Escape] key was pressed. Goodbye!', false);
  }
  
  // check if the Routine should terminate
  if (!continueRoutine) {  // a component has requested a forced-end of Routine
    return Scheduler.Event.NEXT;
  }
  
  continueRoutine = false;  // reverts to True if at least one component still running
  for (const thisComponent of instructionsComponents)
    if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
      continueRoutine = true;
      break;
    }
  
  // refresh the screen if continuing
  if (continueRoutine) {
    return Scheduler.Event.FLIP_REPEAT;
  }
  else {
    return Scheduler.Event.NEXT;
  }
}


function instructionsRoutineEnd() {
  //------Ending Routine 'instructions'-------
  for (const thisComponent of instructionsComponents) {
    if (typeof thisComponent.setAutoDraw === 'function') {
      thisComponent.setAutoDraw(false);
    }
  }
  psychoJS.experiment.addData('instr_key_resp.keys', instr_key_resp.keys);
  if (typeof instr_key_resp.keys !== undefined) {  // we had a response
      psychoJS.experiment.addData('instr_key_resp.rt', instr_key_resp.rt);
      routineTimer.reset();
      }
  
  instr_key_resp.stop();
  psychoJS.experiment.addData("instr_start", instr_start);
  
  // the Routine "instructions" was not non-slip safe, so reset the non-slip timer
  routineTimer.reset();
  
  return Scheduler.Event.NEXT;
}

var instructions_continueComponents;
function instructions_continueRoutineBegin() {
  //------Prepare to start Routine 'instructions_continue'-------
  instr_c_start = globalClock.getTime();
  t = 0;
  instructions_continueClock.reset(); // clock
  frameN = -1;
  // update component parameters for each repeat
  instr_c_key_resp.keys = undefined;
  instr_c_key_resp.rt = undefined;
  // keep track of which components have finished
  instructions_continueComponents = [];
  instructions_continueComponents.push(instruction_continue);
  instructions_continueComponents.push(instr_c_key_resp);
  instructions_continueComponents.push(riskx0);
  instructions_continueComponents.push(surex0);
  
  for (const thisComponent of instructions_continueComponents)
    if ('status' in thisComponent)
      thisComponent.status = PsychoJS.Status.NOT_STARTED;
  
  return Scheduler.Event.NEXT;
}


function instructions_continueRoutineEachFrame() {
  //------Loop for each frame of Routine 'instructions_continue'-------
  let continueRoutine = true; // until we're told otherwise
  // get current time
  t = instructions_continueClock.getTime();
  frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
  // update/draw components on each frame
  
  // *instruction_continue* updates
  if (t >= 0.0 && instruction_continue.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    instruction_continue.tStart = t;  // (not accounting for frame time here)
    instruction_continue.frameNStart = frameN;  // exact frame index
    instruction_continue.setAutoDraw(true);
  }

  
  // *instr_c_key_resp* updates
  if (t >= 0.0 && instr_c_key_resp.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    instr_c_key_resp.tStart = t;  // (not accounting for frame time here)
    instr_c_key_resp.frameNStart = frameN;  // exact frame index
    // keyboard checking is just starting
    psychoJS.window.callOnFlip(function() { instr_c_key_resp.clock.reset(); });  // t=0 on next screen flip
    psychoJS.window.callOnFlip(function() { instr_c_key_resp.start(); }); // start on screen flip
    psychoJS.window.callOnFlip(function() { instr_c_key_resp.clearEvents(); });
  }

  if (instr_c_key_resp.status === PsychoJS.Status.STARTED) {
    let theseKeys = instr_c_key_resp.getKeys({keyList: ['space'], waitRelease: false});
    
    // check for quit:
    if (theseKeys.length > 0 && theseKeys[0].name === 'escape') {
      psychoJS.experiment.experimentEnded = true;
    }
    
    if (theseKeys.length > 0) {  // at least one key was pressed
      if (instr_c_key_resp.keys === undefined) {  // then this was the first keypress
        instr_c_key_resp.keys = theseKeys[0].name;  // just the first key pressed
        instr_c_key_resp.rt = theseKeys[0].rt;
        // a response ends the routine
        continueRoutine = false;
      }
    }
  }
  
  
  // *riskx0* updates
  if (t >= 0.0 && riskx0.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    riskx0.tStart = t;  // (not accounting for frame time here)
    riskx0.frameNStart = frameN;  // exact frame index
    riskx0.setAutoDraw(true);
  }

  
  // *surex0* updates
  if (t >= 0.0 && surex0.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    surex0.tStart = t;  // (not accounting for frame time here)
    surex0.frameNStart = frameN;  // exact frame index
    surex0.setAutoDraw(true);
  }

  // check for quit (typically the Esc key)
  if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
    return psychoJS.quit('The [Escape] key was pressed. Goodbye!', false);
  }
  
  // check if the Routine should terminate
  if (!continueRoutine) {  // a component has requested a forced-end of Routine
    return Scheduler.Event.NEXT;
  }
  
  continueRoutine = false;  // reverts to True if at least one component still running
  for (const thisComponent of instructions_continueComponents)
    if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
      continueRoutine = true;
      break;
    }
  
  // refresh the screen if continuing
  if (continueRoutine) {
    return Scheduler.Event.FLIP_REPEAT;
  }
  else {
    return Scheduler.Event.NEXT;
  }
}


function instructions_continueRoutineEnd() {
  //------Ending Routine 'instructions_continue'-------
  for (const thisComponent of instructions_continueComponents) {
    if (typeof thisComponent.setAutoDraw === 'function') {
      thisComponent.setAutoDraw(false);
    }
  }
  psychoJS.experiment.addData('instr_c_key_resp.keys', instr_c_key_resp.keys);
  if (typeof instr_c_key_resp.keys !== undefined) {  // we had a response
      psychoJS.experiment.addData('instr_c_key_resp.rt', instr_c_key_resp.rt);
      routineTimer.reset();
      }
  
  instr_c_key_resp.stop();
  psychoJS.experiment.addData("instr_c_start", instr_c_start);
  
  // the Routine "instructions_continue" was not non-slip safe, so reset the non-slip timer
  routineTimer.reset();
  
  return Scheduler.Event.NEXT;
}

var instructions_continue_2Components;
function instructions_continue_2RoutineBegin() {
  //------Prepare to start Routine 'instructions_continue_2'-------
  instr_c2_start = globalClock.getTime();
  t = 0;
  instructions_continue_2Clock.reset(); // clock
  frameN = -1;
  // update component parameters for each repeat
  instr_c2_key_resp.keys = undefined;
  instr_c2_key_resp.rt = undefined;
  // keep track of which components have finished
  instructions_continue_2Components = [];
  instructions_continue_2Components.push(instruction_continue_2);
  instructions_continue_2Components.push(instr_c2_key_resp);
  instructions_continue_2Components.push(surex);
  instructions_continue_2Components.push(riskx);
  
  for (const thisComponent of instructions_continue_2Components)
    if ('status' in thisComponent)
      thisComponent.status = PsychoJS.Status.NOT_STARTED;
  
  return Scheduler.Event.NEXT;
}


function instructions_continue_2RoutineEachFrame() {
  //------Loop for each frame of Routine 'instructions_continue_2'-------
  let continueRoutine = true; // until we're told otherwise
  // get current time
  t = instructions_continue_2Clock.getTime();
  frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
  // update/draw components on each frame
  
  // *instruction_continue_2* updates
  if (t >= 0.0 && instruction_continue_2.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    instruction_continue_2.tStart = t;  // (not accounting for frame time here)
    instruction_continue_2.frameNStart = frameN;  // exact frame index
    instruction_continue_2.setAutoDraw(true);
  }

  
  // *instr_c2_key_resp* updates
  if (t >= 0.0 && instr_c2_key_resp.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    instr_c2_key_resp.tStart = t;  // (not accounting for frame time here)
    instr_c2_key_resp.frameNStart = frameN;  // exact frame index
    // keyboard checking is just starting
    psychoJS.window.callOnFlip(function() { instr_c2_key_resp.clock.reset(); });  // t=0 on next screen flip
    psychoJS.window.callOnFlip(function() { instr_c2_key_resp.start(); }); // start on screen flip
    psychoJS.window.callOnFlip(function() { instr_c2_key_resp.clearEvents(); });
  }

  if (instr_c2_key_resp.status === PsychoJS.Status.STARTED) {
    let theseKeys = instr_c2_key_resp.getKeys({keyList: ['space'], waitRelease: false});
    
    // check for quit:
    if (theseKeys.length > 0 && theseKeys[0].name === 'escape') {
      psychoJS.experiment.experimentEnded = true;
    }
    
    if (theseKeys.length > 0) {  // at least one key was pressed
      if (instr_c2_key_resp.keys === undefined) {  // then this was the first keypress
        instr_c2_key_resp.keys = theseKeys[0].name;  // just the first key pressed
        instr_c2_key_resp.rt = theseKeys[0].rt;
        // a response ends the routine
        continueRoutine = false;
      }
    }
  }
  
  
  // *surex* updates
  if (t >= 0.0 && surex.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    surex.tStart = t;  // (not accounting for frame time here)
    surex.frameNStart = frameN;  // exact frame index
    surex.setAutoDraw(true);
  }

  
  // *riskx* updates
  if (t >= 0.0 && riskx.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    riskx.tStart = t;  // (not accounting for frame time here)
    riskx.frameNStart = frameN;  // exact frame index
    riskx.setAutoDraw(true);
  }

  // check for quit (typically the Esc key)
  if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
    return psychoJS.quit('The [Escape] key was pressed. Goodbye!', false);
  }
  
  // check if the Routine should terminate
  if (!continueRoutine) {  // a component has requested a forced-end of Routine
    return Scheduler.Event.NEXT;
  }
  
  continueRoutine = false;  // reverts to True if at least one component still running
  for (const thisComponent of instructions_continue_2Components)
    if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
      continueRoutine = true;
      break;
    }
  
  // refresh the screen if continuing
  if (continueRoutine) {
    return Scheduler.Event.FLIP_REPEAT;
  }
  else {
    return Scheduler.Event.NEXT;
  }
}


function instructions_continue_2RoutineEnd() {
  //------Ending Routine 'instructions_continue_2'-------
  for (const thisComponent of instructions_continue_2Components) {
    if (typeof thisComponent.setAutoDraw === 'function') {
      thisComponent.setAutoDraw(false);
    }
  }
  psychoJS.experiment.addData('instr_c2_key_resp.keys', instr_c2_key_resp.keys);
  if (typeof instr_c2_key_resp.keys !== undefined) {  // we had a response
      psychoJS.experiment.addData('instr_c2_key_resp.rt', instr_c2_key_resp.rt);
      routineTimer.reset();
      }
  
  instr_c2_key_resp.stop();
  psychoJS.experiment.addData("instr_c2_start", instr_c2_start);
  
  // the Routine "instructions_continue_2" was not non-slip safe, so reset the non-slip timer
  routineTimer.reset();
  
  return Scheduler.Event.NEXT;
}

var trials;
var currentLoop;
function trialsLoopBegin(thisScheduler) {
  // set up handler to look after randomisation of conditions etc
  trials = new TrialHandler({
    psychoJS: psychoJS,
    nReps: 1, method: TrialHandler.Method.RANDOM,
    extraInfo: expInfo, originPath: undefined,
    trialList: 'conditions.xlsx',
    seed: undefined, name: 'trials'});
  psychoJS.experiment.addLoop(trials); // add the loop to the experiment
  currentLoop = trials;  // we're now the current loop

  // Schedule all the trials in the trialList:
  for (const thisTrial of trials) {
    thisScheduler.add(importConditions(trials));
    thisScheduler.add(free_choice_clickRoutineBegin);
    thisScheduler.add(free_choice_clickRoutineEachFrame);
    thisScheduler.add(free_choice_clickRoutineEnd);
    thisScheduler.add(endLoopIteration({thisScheduler, isTrials : true}));
  }

  return Scheduler.Event.NEXT;
}


function trialsLoopEnd() {
  psychoJS.experiment.removeLoop(trials);

  return Scheduler.Event.NEXT;
}

var score;
var end_routine;
var made_risk_choice;
var made_sure_choice;
var click_choice;
var click_reward;
var prob;
var mag;
var gotValidClick;
var free_choice_clickComponents;
function free_choice_clickRoutineBegin() {
  //------Prepare to start Routine 'free_choice_click'-------
  fixcross_start = globalClock.getTime();
  t = 0;
  free_choice_clickClock.reset(); // clock
  frameN = -1;
  // update component parameters for each repeat
  score = 0;
  selector_reward.opacity = 0;
  reward.opacity = 0;
  end_routine = false;
  made_risk_choice = false;
  made_sure_choice = false;
  click_choice = 0;
  click_reward = 0;
  prob = probability;
  mag = risk_amount;
  
  // setup some python lists for storing info about the mouse
  // current position of the mouse:
  mouse.x = [];
  mouse.y = [];
  mouse.leftButton = [];
  mouse.midButton = [];
  mouse.rightButton = [];
  mouse.time = [];
  mouse.clicked_name = [];
  gotValidClick = false; // until a click is received
  risk.setImage(riskbet_circle);
  // keep track of which components have finished
  free_choice_clickComponents = [];
  free_choice_clickComponents.push(cross);
  free_choice_clickComponents.push(mouse);
  free_choice_clickComponents.push(sure);
  free_choice_clickComponents.push(risk);
  free_choice_clickComponents.push(reward);
  free_choice_clickComponents.push(selector_risk);
  free_choice_clickComponents.push(selector_sure);
  free_choice_clickComponents.push(selector_reward);
  
  for (const thisComponent of free_choice_clickComponents)
    if ('status' in thisComponent)
      thisComponent.status = PsychoJS.Status.NOT_STARTED;
  
  return Scheduler.Event.NEXT;
}

var frameRemains;
var prevButtonState;
function free_choice_clickRoutineEachFrame() {
  //------Loop for each frame of Routine 'free_choice_click'-------
  let continueRoutine = true; // until we're told otherwise
  // get current time
  t = free_choice_clickClock.getTime();
  frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
  // update/draw components on each frame
  
  // *cross* updates
  if (t >= 0 && cross.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    cross.tStart = t;  // (not accounting for frame time here)
    cross.frameNStart = frameN;  // exact frame index
    cross.setAutoDraw(true);
  }

  frameRemains = 0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
  if (cross.status === PsychoJS.Status.STARTED && t >= frameRemains) {
    cross.setAutoDraw(false);
  }
  if ((((sure.contains(mouse) && mouse.getPressed()[0] === 1) && (made_risk_choice === false)) && (made_sure_choice === false))) {
      click_choice = t;
      psychoJS.experiment.addData("click_choice", click_choice);
      selector_sure.opacity = 1;
      reward.opacity = 1;
      made_sure_choice = true;
      psychoJS.experiment.addData("risk_choice", 0);
      score = sure_amount;
      total = (total + score);
      if ((mytrialN === n1)) {
          score1 = score;
      } else {
          if ((mytrialN === n2)) {
              score2 = score;
          }
      }
      psychoJS.experiment.addData("score", sure_amount);
  } else {
      if ((((risk.contains(mouse) && mouse.getPressed()[0] === 1) && (made_risk_choice === false)) && (made_sure_choice === false))) {
          click_choice = t;
          psychoJS.experiment.addData("click_choice", click_choice);
          selector_risk.opacity = 1;
          reward.opacity = 1;
          made_risk_choice = true;
          psychoJS.experiment.addData("risk_choice", 1);
          score = (risk_amount * risk_outcome);
          total = (total + score);
          if ((mytrialN === n1)) {
              score1 = score;
          } else {
              if ((mytrialN === n2)) {
                  score2 = score;
              }
          }
          psychoJS.experiment.addData("score", score);
      } else {
          if (((made_risk_choice === true) || (made_sure_choice === true))) {
              if (reward.contains(mouse) && mouse.getPressed()[0] === 1) {
                  click_reward = t;
                  psychoJS.experiment.addData("click_reward", click_reward);
                  selector_risk.opacity = 0;
                  selector_sure.opacity = 0;
                  selector_reward.opacity = 1;
                  clock.reset();
                  while ((clock.getTime() < 0.5)) {
                      continueRoutine = true;
                  }
                  continueRoutine = false;
              }
          }
      }
  }
  
  // *mouse* updates
  if (t >= 0.5 && mouse.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    stimuli_start = globalClock.getTime();
    mouse.tStart = t;  // (not accounting for frame time here)
    mouse.frameNStart = frameN;  // exact frame index
    mouse.status = PsychoJS.Status.STARTED;
    mouse.mouseClock.reset();
    prevButtonState = mouse.getPressed();  // if button is down already this ISN'T a new click
    }
  if (mouse.status === PsychoJS.Status.STARTED) {  // only update if started and not finished!
    let buttons = mouse.getPressed();
    if (!buttons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
      prevButtonState = buttons;
      if (buttons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
        const xys = mouse.getPos();
        mouse.x.push(xys[0]);
        mouse.y.push(xys[1]);
        mouse.leftButton.push(buttons[0]);
        mouse.midButton.push(buttons[1]);
        mouse.rightButton.push(buttons[2]);
        mouse.time.push(mouse.mouseClock.getTime());
        // check if the mouse was inside our 'clickable' objects
        gotValidClick = false;
        for (const obj of [sure, risk, reward]) {
          if (obj.contains(mouse)) {
            gotValidClick = true;
            mouse.clicked_name.push(obj.name)
          }
        }
      }
    }
  }
  
  // *sure* updates
  if (t >= 0.5 && sure.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    sure.tStart = t;  // (not accounting for frame time here)
    sure.frameNStart = frameN;  // exact frame index
    sure.setAutoDraw(true);
  }

  
  // *risk* updates
  if (t >= 0.5 && risk.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    risk.tStart = t;  // (not accounting for frame time here)
    risk.frameNStart = frameN;  // exact frame index
    risk.setAutoDraw(true);
  }

  
  // *reward* updates
  if (t >= 0.5 && reward.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    reward.tStart = t;  // (not accounting for frame time here)
    reward.frameNStart = frameN;  // exact frame index
    reward.setAutoDraw(true);
  }

  
  // *selector_risk* updates
  if (t >= 0.5 && selector_risk.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    selector_risk.tStart = t;  // (not accounting for frame time here)
    selector_risk.frameNStart = frameN;  // exact frame index
    selector_risk.setAutoDraw(true);
  }

  
  // *selector_sure* updates
  if (t >= 0.5 && selector_sure.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    selector_sure.tStart = t;  // (not accounting for frame time here)
    selector_sure.frameNStart = frameN;  // exact frame index
    selector_sure.setAutoDraw(true);
  }

  
  // *selector_reward* updates
  if (t >= 0.5 && selector_reward.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    selector_reward.tStart = t;  // (not accounting for frame time here)
    selector_reward.frameNStart = frameN;  // exact frame index
    selector_reward.setAutoDraw(true);
  }

  // check for quit (typically the Esc key)
  if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
    return psychoJS.quit('The [Escape] key was pressed. Goodbye!', false);
  }
  
  // check if the Routine should terminate
  if (!continueRoutine) {  // a component has requested a forced-end of Routine
    return Scheduler.Event.NEXT;
  }
  
  continueRoutine = false;  // reverts to True if at least one component still running
  for (const thisComponent of free_choice_clickComponents)
    if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
      continueRoutine = true;
      break;
    }
  
  // refresh the screen if continuing
  if (continueRoutine) {
    return Scheduler.Event.FLIP_REPEAT;
  }
  else {
    return Scheduler.Event.NEXT;
  }
}


function free_choice_clickRoutineEnd() {
  //------Ending Routine 'free_choice_click'-------
  for (const thisComponent of free_choice_clickComponents) {
    if (typeof thisComponent.setAutoDraw === 'function') {
      thisComponent.setAutoDraw(false);
    }
  }
  psychoJS.experiment.addData("fixcross_start", fixcross_start);
  psychoJS.experiment.addData("stimuli_start", stimuli_start);
  psychoJS.experiment.addData("total", total);
  psychoJS.experiment.addData("score1", score1);
  psychoJS.experiment.addData("score2", score2);
  mytrialN = (mytrialN + 1);
  psychoJS.experiment.addData("mytrialN", mytrialN);
  
  // store data for thisExp (ExperimentHandler)
  psychoJS.experiment.addData('mouse.x', mouse.x);
  psychoJS.experiment.addData('mouse.y', mouse.y);
  psychoJS.experiment.addData('mouse.leftButton', mouse.leftButton);
  psychoJS.experiment.addData('mouse.midButton', mouse.midButton);
  psychoJS.experiment.addData('mouse.rightButton', mouse.rightButton);
  psychoJS.experiment.addData('mouse.time', mouse.time);
  psychoJS.experiment.addData('mouse.clicked_name', mouse.clicked_name);
  
  // the Routine "free_choice_click" was not non-slip safe, so reset the non-slip timer
  routineTimer.reset();
  
  return Scheduler.Event.NEXT;
}

var total_scoreComponents;
var scoreText;
function total_scoreRoutineBegin() {
  //------Prepare to start Routine 'total_score'-------
  totalscore_start = globalClock.getTime();
  t = 0;
  total_scoreClock.reset(); // clock
  frameN = -1;
  routineTimer.add(15.000000);
  // update component parameters for each repeat
  //This is the end of the experiment. \n\nYou earned %d coins from the first and \n\n%d coins from the second randomly picked trials. \n\nThank you for your participation!" % (score1,score2)
  scoreText="This is the end of the experiment. \n\nYou earned  " + score1.toFixed() + " coins from the first and " + score2.toFixed()  + " coins from the second randomly picked trials. \n\nThank you for your participation!";
  totalScoretext.setText(scoreText);
  // keep track of which components have finished
  total_scoreComponents = [];
  total_scoreComponents.push(totalScoretext);
  
  for (const thisComponent of total_scoreComponents)
    if ('status' in thisComponent)
      thisComponent.status = PsychoJS.Status.NOT_STARTED;
  
  return Scheduler.Event.NEXT;
}


function total_scoreRoutineEachFrame() {
  //------Loop for each frame of Routine 'total_score'-------
  let continueRoutine = true; // until we're told otherwise
  // get current time
  t = total_scoreClock.getTime();
  frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
  // update/draw components on each frame
  
  // *totalScoretext* updates
  if (t >= 0.0 && totalScoretext.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    totalScoretext.tStart = t;  // (not accounting for frame time here)
    totalScoretext.frameNStart = frameN;  // exact frame index
    totalScoretext.setAutoDraw(true);
  }

  frameRemains = 0.0 + 15.0 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
  if (totalScoretext.status === PsychoJS.Status.STARTED && t >= frameRemains) {
    totalScoretext.setAutoDraw(false);
  }
  // check for quit (typically the Esc key)
  if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
    return psychoJS.quit('The [Escape] key was pressed. Goodbye!', false);
  }
  
  // check if the Routine should terminate
  if (!continueRoutine) {  // a component has requested a forced-end of Routine
    return Scheduler.Event.NEXT;
  }
  
  continueRoutine = false;  // reverts to True if at least one component still running
  for (const thisComponent of total_scoreComponents)
    if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
      continueRoutine = true;
      break;
    }
  
  // refresh the screen if continuing
  if (continueRoutine && routineTimer.getTime() > 0) {
    return Scheduler.Event.FLIP_REPEAT;
  }
  else {
    return Scheduler.Event.NEXT;
  }
}


function total_scoreRoutineEnd() {
  //------Ending Routine 'total_score'-------
  for (const thisComponent of total_scoreComponents) {
    if (typeof thisComponent.setAutoDraw === 'function') {
      thisComponent.setAutoDraw(false);
    }
  }
  psychoJS.experiment.addData("totalscore_start", totalscore_start);
  
  return Scheduler.Event.NEXT;
}


function endLoopIteration({thisScheduler, isTrials=true}) {
  // ------Prepare for next entry------
  return function () {
    // ------Check if user ended loop early------
    if (currentLoop.finished) {
      // Check for and save orphaned data
      if (Object.keys(psychoJS.experiment._thisEntry).length > 0) {
        psychoJS.experiment.nextEntry();
      }
      thisScheduler.stop();
    } else if (isTrials) {
      psychoJS.experiment.nextEntry();
    }
  return Scheduler.Event.NEXT;
  };
}


function importConditions(loop) {
  const trialIndex = loop.getTrialIndex();
  return function () {
    loop.setTrialIndex(trialIndex);
    psychoJS.importAttributes(loop.getCurrentTrial());
    return Scheduler.Event.NEXT;
    };
}


function quitPsychoJS(message, isCompleted) {
  // Check for and save orphaned data
  if (Object.keys(psychoJS.experiment._thisEntry).length > 0) {
    psychoJS.experiment.nextEntry();
  }
  psychoJS.window.close();
  psychoJS.quit({message: message, isCompleted: isCompleted});

  return Scheduler.Event.QUIT;
}
