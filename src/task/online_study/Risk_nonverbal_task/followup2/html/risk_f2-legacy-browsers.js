/**************** 
 * Risk_F2 Test *
 ****************/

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
let expName = 'risk_f2';  // from the Builder filename that created this script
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
flowScheduler.add(emailRoutineBegin);
flowScheduler.add(emailRoutineEachFrame);
flowScheduler.add(emailRoutineEnd);
flowScheduler.add(instructionsRoutineBegin);
flowScheduler.add(instructionsRoutineEachFrame);
flowScheduler.add(instructionsRoutineEnd);
flowScheduler.add(instructions_continueRoutineBegin);
flowScheduler.add(instructions_continueRoutineEachFrame);
flowScheduler.add(instructions_continueRoutineEnd);
flowScheduler.add(instructions_continue_2RoutineBegin);
flowScheduler.add(instructions_continue_2RoutineEachFrame);
flowScheduler.add(instructions_continue_2RoutineEnd);
const training_loopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(training_loopLoopBegin, training_loopLoopScheduler);
flowScheduler.add(training_loopLoopScheduler);
flowScheduler.add(training_loopLoopEnd);
flowScheduler.add(instructions_aftertrainingRoutineBegin);
flowScheduler.add(instructions_aftertrainingRoutineEachFrame);
flowScheduler.add(instructions_aftertrainingRoutineEnd);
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
  psychoJS.setRedirectUrls(('https://nyu-paid-psych.sona-systems.com/webstudy_credit.aspx?experiment_id=299&credit_token=f99136ded96a4faf8b960705f3749202&survey_code=' + expInfo['participant']), '');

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
var emailClock;
var get_email;
var text;
var instructionsClock;
var instruction;
var instr_key_resp;
var instructions_continueClock;
var instruction_continue;
var instr_c_key_resp;
var instructions_continue_2Clock;
var instruction_continue_2;
var instr_c2_key_resp;
var training_choice_clickClock;
var cross_2;
var cue_sound_2;
var clock;
var mouse_2;
var sure_2;
var risk_2;
var reward_2;
var selector_risk_2;
var selector_sure_2;
var selector_reward_2;
var training_reward_screenClock;
var coin_r2;
var coin_s2;
var coin_bag_2;
var sure_circle_2;
var risk_circle_2;
var sure_sound_2;
var risk_sound_2;
var instructions_aftertrainingClock;
var instruction_continue_3;
var instr_c3_atr_key_resp;
var free_choice_clickClock;
var cross;
var cue_sound;
var total;
var mouse;
var sure;
var risk;
var reward;
var selector_risk;
var selector_sure;
var selector_reward;
var reward_screenClock;
var coin_r;
var coin_s;
var coin_bag;
var sure_circle;
var risk_circle;
var sure_sound;
var risk_sound;
var total_scoreClock;
var totalScoretext;
var globalClock;
var routineTimer;
var instr_start; // added for global timing
var instr_c_start;
var instr_c2_start;
var instr_c3_start;
var fixcross_start;
var cuesound_start;
var stimuli_start;
var reward_start;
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
  
  // Initialize components for Routine "email"
  emailClock = new util.Clock();
  get_email = new visual.TextStim({
    win: psychoJS.window,
    name: 'get_email',
    text: 'Please type in your preferred email to receive the Amazon Gift Card\n(press the spacebar for @, use equal for _)\nand \npress return when ready',
    font: 'Arial',
    units : undefined, 
    pos: [0, 0.3], height: 0.05,  wrapWidth: undefined, ori: 0,
    color: new util.Color('white'),  opacity: 1,
    depth: 0.0 
  });
  
  text = new visual.TextStim({
    win: psychoJS.window,
    name: 'text',
    text: '',
    font: 'Arial',
    units : undefined, 
    pos: [0, 0], height: 0.05,  wrapWidth: undefined, ori: 0,
    color: new util.Color('white'),  opacity: 1,
    depth: -1.0 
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
    text: 'We would like you to play the game \nand earn coins.\n\nIf you select the blue circle,\ncoins you earn are always the same.\nIf you select  the yellow circle,\ncoins you earn will vary.\nAfter selection, \npress white circle to collect coins.\n\nPress the spacebar to continue.',
    font: 'Arial',
    units : undefined, 
    pos: [0, 0], height: 0.05,  wrapWidth: undefined, ori: 0,
    color: new util.Color('white'),  opacity: 1,
    depth: 0.0 
  });
  
  instr_c_key_resp = new core.Keyboard({psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "instructions_continue_2"
  instructions_continue_2Clock = new util.Clock();
  instruction_continue_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'instruction_continue_2',
    text: 'You will hear a sound \nin the beginning of each trial.\nPitch of this sound varies\nwith the number of coins.\nRhythm of this sound varies\nwith the chance to earn the coins.\nPlease make sure you are not muted.\n\nThis is a second follow-up study, \nthe sound map is the same as in the first follow-up study.\n\nPress the spacebar to go through the training trials again. \nThe coins you earn now will not be added to the total.',
    font: 'Arial',
    units : undefined, 
    pos: [0, 0], height: 0.05,  wrapWidth: undefined, ori: 0,
    color: new util.Color('white'),  opacity: 1,
    depth: 0.0 
  });
  
  instr_c2_key_resp = new core.Keyboard({psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "training_choice_click"
  training_choice_clickClock = new util.Clock();
  cross_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'cross_2', units : undefined, 
    image : 'images/fix.png', mask : undefined,
    ori : 0, pos : [0, 0], size : [0.1, 0.1],
    color : new util.Color([1, 1, 1]), opacity : 1,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : 0.0 
  });
  cue_sound_2 = new Sound({
    win: psychoJS.window,
    value: 'A',
    secs: 2,
    });
  cue_sound_2.setVolume(0.5);
  clock = new util.Clock();
  
  mouse_2 = new core.Mouse({
    win: psychoJS.window,
  });
  mouse_2.mouseClock = new util.Clock();
  sure_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'sure_2', units : undefined, 
    image : 'images/surebet.png', mask : undefined,
    ori : 0, pos : [(- 0.3), 0], size : [0.2, 0.2],
    color : new util.Color([1, 1, 1]), opacity : 1,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -4.0 
  });
  risk_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'risk_2', units : undefined, 
    image : 'images/riskbet.png', mask : undefined,
    ori : 0, pos : [0.3, 0], size : [0.2, 0.2],
    color : new util.Color([1, 1, 1]), opacity : 1,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -5.0 
  });
  reward_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'reward_2', units : undefined, 
    image : 'images/rewardport.png', mask : undefined,
    ori : 0, pos : [0, (- 0.3)], size : [0.2, 0.2],
    color : new util.Color([1, 1, 1]), opacity : 1,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -6.0 
  });
  selector_risk_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'selector_risk_2', units : undefined, 
    image : 'images/selector.png', mask : undefined,
    ori : 0, pos : [0.3, 0], size : [0.25, 0.25],
    color : new util.Color([1, 1, 1]), opacity : 0,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -7.0 
  });
  selector_sure_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'selector_sure_2', units : undefined, 
    image : 'images/selector.png', mask : undefined,
    ori : 0, pos : [(- 0.3), 0], size : [0.25, 0.25],
    color : new util.Color([1, 1, 1]), opacity : 0,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -8.0 
  });
  selector_reward_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'selector_reward_2', units : undefined, 
    image : 'images/selector.png', mask : undefined,
    ori : 0, pos : [0, (- 0.3)], size : [0.25, 0.25],
    color : new util.Color([1, 1, 1]), opacity : 0,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -9.0 
  });
  // Initialize components for Routine "training_reward_screen"
  training_reward_screenClock = new util.Clock();
  coin_r2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'coin_r2', units : undefined, 
    image : undefined, mask : undefined,
    ori : 0, pos : [0.55, (- 0.1)], size : 1.0,
    color : new util.Color([1, 1, 1]), opacity : 0,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : 0.0 
  });
  coin_s2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'coin_s2', units : undefined, 
    image : undefined, mask : undefined,
    ori : 0, pos : [0.55, (- 0.1)], size : [0.05, 0.0355],
    color : new util.Color([1, 1, 1]), opacity : 0,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -1.0 
  });
  coin_bag_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'coin_bag_2', units : undefined, 
    image : 'images/coin_bag.png', mask : undefined,
    ori : 0, pos : [0.55, (- 0.3)], size : [0.15, 0.15],
    color : new util.Color([1, 1, 1]), opacity : 0,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -2.0 
  });
  sure_circle_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'sure_circle_2', units : undefined, 
    image : 'images/reward-circle.png', mask : undefined,
    ori : 0, pos : [0, 0], size : [0.3, 0.3],
    color : new util.Color([1, 1, 1]), opacity : 0,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -3.0 
  });
  risk_circle_2 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'risk_circle_2', units : undefined, 
    image : undefined, mask : undefined,
    ori : 0, pos : [0, 0], size : [0.3, 0.3],
    color : new util.Color([1, 1, 1]), opacity : 0,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -4.0 
  });
  sure_sound_2 = new Sound({
    win: psychoJS.window,
    value: 'sounds/reward-3.wav',
    secs: (- 1),
    });
  sure_sound_2.setVolume(0);
  risk_sound_2 = new Sound({
    win: psychoJS.window,
    value: 'A',
    secs: (- 1),
    });
  risk_sound_2.setVolume(0);
  // Initialize components for Routine "instructions_aftertraining"
  instructions_aftertrainingClock = new util.Clock();
  instruction_continue_3 = new visual.TextStim({
    win: psychoJS.window,
    name: 'instruction_continue_3',
    text: 'The training is finished.\nAll coins you earn from now on \nwill be added to the total.\n \nPress the spacebar to start the game.',
    font: 'Arial',
    units : undefined, 
    pos: [0, 0], height: 0.05,  wrapWidth: undefined, ori: 0,
    color: new util.Color('white'),  opacity: 1,
    depth: 0.0 
  });
  
  instr_c3_atr_key_resp = new core.Keyboard({psychoJS, clock: new util.Clock(), waitForStart: true});
  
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
  cue_sound = new Sound({
    win: psychoJS.window,
    value: 'A',
    secs: 2,
    });
  cue_sound.setVolume(0.5);
  total = 0;
  //clock = new core.Clock();
  
  mouse = new core.Mouse({
    win: psychoJS.window,
  });
  mouse.mouseClock = new util.Clock();
  sure = new visual.ImageStim({
    win : psychoJS.window,
    name : 'sure', units : undefined, 
    image : 'images/surebet.png', mask : undefined,
    ori : 0, pos : [(- 0.3), 0], size : [0.2, 0.2],
    color : new util.Color([1, 1, 1]), opacity : 1,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -4.0 
  });
  risk = new visual.ImageStim({
    win : psychoJS.window,
    name : 'risk', units : undefined, 
    image : 'images/riskbet.png', mask : undefined,
    ori : 0, pos : [0.3, 0], size : [0.2, 0.2],
    color : new util.Color([1, 1, 1]), opacity : 1,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -5.0 
  });
  reward = new visual.ImageStim({
    win : psychoJS.window,
    name : 'reward', units : undefined, 
    image : 'images/rewardport.png', mask : undefined,
    ori : 0, pos : [0, (- 0.3)], size : [0.2, 0.2],
    color : new util.Color([1, 1, 1]), opacity : 1,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -6.0 
  });
  selector_risk = new visual.ImageStim({
    win : psychoJS.window,
    name : 'selector_risk', units : undefined, 
    image : 'images/selector.png', mask : undefined,
    ori : 0, pos : [0.3, 0], size : [0.25, 0.25],
    color : new util.Color([1, 1, 1]), opacity : 0,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -7.0 
  });
  selector_sure = new visual.ImageStim({
    win : psychoJS.window,
    name : 'selector_sure', units : undefined, 
    image : 'images/selector.png', mask : undefined,
    ori : 0, pos : [(- 0.3), 0], size : [0.25, 0.25],
    color : new util.Color([1, 1, 1]), opacity : 0,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -8.0 
  });
  selector_reward = new visual.ImageStim({
    win : psychoJS.window,
    name : 'selector_reward', units : undefined, 
    image : 'images/selector.png', mask : undefined,
    ori : 0, pos : [0, (- 0.3)], size : [0.25, 0.25],
    color : new util.Color([1, 1, 1]), opacity : 0,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -9.0 
  });
  // Initialize components for Routine "reward_screen"
  reward_screenClock = new util.Clock();
  coin_r = new visual.ImageStim({
    win : psychoJS.window,
    name : 'coin_r', units : undefined, 
    image : undefined, mask : undefined,
    ori : 0, pos : [0.55, (- 0.1)], size : 1.0,
    color : new util.Color([1, 1, 1]), opacity : 0,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : 0.0 
  });
  coin_s = new visual.ImageStim({
    win : psychoJS.window,
    name : 'coin_s', units : undefined, 
    image : undefined, mask : undefined,
    ori : 0, pos : [0.55, (- 0.1)], size : [0.05, 0.0355],
    color : new util.Color([1, 1, 1]), opacity : 0,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -1.0 
  });
  coin_bag = new visual.ImageStim({
    win : psychoJS.window,
    name : 'coin_bag', units : undefined, 
    image : 'images/coin_bag.png', mask : undefined,
    ori : 0, pos : [0.55, (- 0.3)], size : [0.15, 0.15],
    color : new util.Color([1, 1, 1]), opacity : 0,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -2.0 
  });
  sure_circle = new visual.ImageStim({
    win : psychoJS.window,
    name : 'sure_circle', units : undefined, 
    image : 'images/reward-circle.png', mask : undefined,
    ori : 0, pos : [0, 0], size : [0.3, 0.3],
    color : new util.Color([1, 1, 1]), opacity : 0,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -3.0 
  });
  risk_circle = new visual.ImageStim({
    win : psychoJS.window,
    name : 'risk_circle', units : undefined, 
    image : undefined, mask : undefined,
    ori : 0, pos : [0, 0], size : [0.3, 0.3],
    color : new util.Color([1, 1, 1]), opacity : 0,
    flipHoriz : false, flipVert : false,
    texRes : 128, interpolate : true, depth : -4.0 
  });
  sure_sound = new Sound({
    win: psychoJS.window,
    value: 'sounds/reward-3.wav',
    secs: (- 1),
    });
  sure_sound.setVolume(0);
  risk_sound = new Sound({
    win: psychoJS.window,
    value: 'A',
    secs: (- 1),
    });
  risk_sound.setVolume(0);
  // Initialize components for Routine "total_score"
  total_scoreClock = new util.Clock();
  totalScoretext = new visual.TextStim({
    win: psychoJS.window,
    name: 'totalScoretext',
    text: 'default text',
    font: 'Arial',
    units : undefined, 
    pos: [0, 0], height: 0.07,  wrapWidth: undefined, ori: 0,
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
  
  consentComponents.forEach( function(thisComponent) {
    if ('status' in thisComponent)
      thisComponent.status = PsychoJS.Status.NOT_STARTED;
     });
  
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
  consentComponents.forEach( function(thisComponent) {
    if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
      continueRoutine = true;
    }});
  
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
  consentComponents.forEach( function(thisComponent) {
    if (typeof thisComponent.setAutoDraw === 'function') {
      thisComponent.setAutoDraw(false);
    }});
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
  
  consent_2Components.forEach( function(thisComponent) {
    if ('status' in thisComponent)
      thisComponent.status = PsychoJS.Status.NOT_STARTED;
     });
  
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
  consent_2Components.forEach( function(thisComponent) {
    if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
      continueRoutine = true;
    }});
  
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
  consent_2Components.forEach( function(thisComponent) {
    if (typeof thisComponent.setAutoDraw === 'function') {
      thisComponent.setAutoDraw(false);
    }});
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
  
  consent_3Components.forEach( function(thisComponent) {
    if ('status' in thisComponent)
      thisComponent.status = PsychoJS.Status.NOT_STARTED;
     });
  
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
  consent_3Components.forEach( function(thisComponent) {
    if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
      continueRoutine = true;
    }});
  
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
  consent_3Components.forEach( function(thisComponent) {
    if (typeof thisComponent.setAutoDraw === 'function') {
      thisComponent.setAutoDraw(false);
    }});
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
  
  consent_agreeComponents.forEach( function(thisComponent) {
    if ('status' in thisComponent)
      thisComponent.status = PsychoJS.Status.NOT_STARTED;
     });
  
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
  consent_agreeComponents.forEach( function(thisComponent) {
    if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
      continueRoutine = true;
    }});
  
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
  consent_agreeComponents.forEach( function(thisComponent) {
    if (typeof thisComponent.setAutoDraw === 'function') {
      thisComponent.setAutoDraw(false);
    }});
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

var modify;
var emailComponents;
function emailRoutineBegin() {
  //------Prepare to start Routine 'email'-------
  t = 0;
  emailClock.reset(); // clock
  frameN = -1;
  // update component parameters for each repeat
  modify = false;
  text.text = "";
  //event.clearEvents("keyboard");
  
  // keep track of which components have finished
  emailComponents = [];
  emailComponents.push(get_email);
  emailComponents.push(text);
  
  emailComponents.forEach( function(thisComponent) {
    if ('status' in thisComponent)
      thisComponent.status = PsychoJS.Status.NOT_STARTED;
     });
  
  return Scheduler.Event.NEXT;
}

var textAdd;
function emailRoutineEachFrame() {
  //------Loop for each frame of Routine 'email'-------
  let continueRoutine = true; // until we're told otherwise
  // get current time
  t = emailClock.getTime();
  frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
  // update/draw components on each frame
  
  // *get_email* updates
  if (t >= 0.0 && get_email.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    get_email.tStart = t;  // (not accounting for frame time here)
    get_email.frameNStart = frameN;  // exact frame index
    get_email.setAutoDraw(true);
  }

  
  // *text* updates
  if (t >= 0.0 && text.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    text.tStart = t;  // (not accounting for frame time here)
    text.frameNStart = frameN;  // exact frame index
    text.setAutoDraw(true);
  }

  let theseKeys = psychoJS.eventManager.getKeys();
  if (theseKeys.length > 0) {  // at least one key was pressed
    textAdd = theseKeys[theseKeys.length-1]; 
    }
  
  
  if (textAdd === 'return') {
      textAdd = '';  // Add nothing
      continueRoutine = false;  // End routine (if that is what you want)
  } else if (textAdd === 'space') {
      textAdd = '@';  // Add AT
  } else if (textAdd === 'period') {
      textAdd = '.';  // Add a period
  } else if (textAdd === 'minus') {
      textAdd = '-';  // Add a dash
  } else if (textAdd === 'equal') {
      textAdd = '_';  // Add an underscore
  } else if (textAdd === 'backspace') {
      text.text = text.text.slice(0, -1);
      textAdd = undefined;
  } else if (['lshift', 'rshift'].includes(textAdd)) {
      modify = true;
  } else if (textAdd !== undefined) {
      if (modify) {
          text.text = text.text + textAdd.toUpperCase();
          modify = false;
      } else {
          text.text = text.text + textAdd
      }
      textAdd = undefined;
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
  emailComponents.forEach( function(thisComponent) {
    if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
      continueRoutine = true;
    }});
  
  // refresh the screen if continuing
  if (continueRoutine) {
    return Scheduler.Event.FLIP_REPEAT;
  }
  else {
    return Scheduler.Event.NEXT;
  }
}


function emailRoutineEnd() {
  //------Ending Routine 'email'-------
  emailComponents.forEach( function(thisComponent) {
    if (typeof thisComponent.setAutoDraw === 'function') {
      thisComponent.setAutoDraw(false);
    }});
  psychoJS.experiment.addData("email", text.text);
  
  // the Routine "email" was not non-slip safe, so reset the non-slip timer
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
  
  instructionsComponents.forEach( function(thisComponent) {
    if ('status' in thisComponent)
      thisComponent.status = PsychoJS.Status.NOT_STARTED;
     });
  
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
  instructionsComponents.forEach( function(thisComponent) {
    if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
      continueRoutine = true;
    }});
  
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
  instructionsComponents.forEach( function(thisComponent) {
    if (typeof thisComponent.setAutoDraw === 'function') {
      thisComponent.setAutoDraw(false);
    }});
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
  
  instructions_continueComponents.forEach( function(thisComponent) {
    if ('status' in thisComponent)
      thisComponent.status = PsychoJS.Status.NOT_STARTED;
     });
  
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
  
  // check for quit (typically the Esc key)
  if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
    return psychoJS.quit('The [Escape] key was pressed. Goodbye!', false);
  }
  
  // check if the Routine should terminate
  if (!continueRoutine) {  // a component has requested a forced-end of Routine
    return Scheduler.Event.NEXT;
  }
  
  continueRoutine = false;  // reverts to True if at least one component still running
  instructions_continueComponents.forEach( function(thisComponent) {
    if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
      continueRoutine = true;
    }});
  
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
  instructions_continueComponents.forEach( function(thisComponent) {
    if (typeof thisComponent.setAutoDraw === 'function') {
      thisComponent.setAutoDraw(false);
    }});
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
  
  instructions_continue_2Components.forEach( function(thisComponent) {
    if ('status' in thisComponent)
      thisComponent.status = PsychoJS.Status.NOT_STARTED;
     });
  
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
  
  // check for quit (typically the Esc key)
  if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
    return psychoJS.quit('The [Escape] key was pressed. Goodbye!', false);
  }
  
  // check if the Routine should terminate
  if (!continueRoutine) {  // a component has requested a forced-end of Routine
    return Scheduler.Event.NEXT;
  }
  
  continueRoutine = false;  // reverts to True if at least one component still running
  instructions_continue_2Components.forEach( function(thisComponent) {
    if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
      continueRoutine = true;
    }});
  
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
  instructions_continue_2Components.forEach( function(thisComponent) {
    if (typeof thisComponent.setAutoDraw === 'function') {
      thisComponent.setAutoDraw(false);
    }});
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

var training_loop;
var currentLoop;
var trialIterator;
function training_loopLoopBegin(thisScheduler) {
  // set up handler to look after randomisation of conditions etc
  training_loop = new TrialHandler({
    psychoJS: psychoJS,
    nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
    extraInfo: expInfo, originPath: undefined,
    trialList: 'trainingconditions.xlsx',
    seed: undefined, name: 'training_loop'});
  psychoJS.experiment.addLoop(training_loop); // add the loop to the experiment
  currentLoop = training_loop;  // we're now the current loop

  // Schedule all the trials in the trialList:
  trialIterator = training_loop[Symbol.iterator]();
  while(true) {
    let result = trialIterator.next();
    if (result.done);
      break;
    let thisTraining_loop = result.value;
    thisScheduler.add(importConditions(training_loop));
    thisScheduler.add(training_choice_clickRoutineBegin);
    thisScheduler.add(training_choice_clickRoutineEachFrame);
    thisScheduler.add(training_choice_clickRoutineEnd);
    thisScheduler.add(training_reward_screenRoutineBegin);
    thisScheduler.add(training_reward_screenRoutineEachFrame);
    thisScheduler.add(training_reward_screenRoutineEnd);
    thisScheduler.add(endLoopIteration({thisScheduler, isTrials : true}));
  }

  return Scheduler.Event.NEXT;
}


function training_loopLoopEnd() {
  psychoJS.experiment.removeLoop(training_loop);

  return Scheduler.Event.NEXT;
}

var trials;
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
  trialIterator = trials[Symbol.iterator]();
  while(true) {
    let result = trialIterator.next();
    if (result.done);
      break;
    let thisTrial = result.value;
    thisScheduler.add(importConditions(trials));
    thisScheduler.add(free_choice_clickRoutineBegin);
    thisScheduler.add(free_choice_clickRoutineEachFrame);
    thisScheduler.add(free_choice_clickRoutineEnd);
    thisScheduler.add(reward_screenRoutineBegin);
    thisScheduler.add(reward_screenRoutineEachFrame);
    thisScheduler.add(reward_screenRoutineEnd);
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
var dur;
var prob;
var mag;
var gotValidClick;
var training_choice_clickComponents;
function training_choice_clickRoutineBegin() {
  //------Prepare to start Routine 'training_choice_click'-------
  fixcross_start = globalClock.getTime();
  t = 0;
  training_choice_clickClock.reset(); // clock
  frameN = -1;
  // update component parameters for each repeat
  cue_sound_2 = new Sound({
    win: psychoJS.window,
    value: sound_cue,
    secs: 2,
    });
  cue_sound_2.secs=2;
  cue_sound_2.setVolume(0.5);
  score = 0;
  selector_reward_2.opacity = 0;
  reward_2.opacity = 0;
  sure_2.opacity = 0;
  end_routine = false;
  made_risk_choice = false;
  made_sure_choice = false;
  click_choice = 0;
  click_reward = 0;
  dur = cue_sound_2.getDuration();
  prob = probability;
  mag = risk_amount;
  
  // setup some python lists for storing info about the mouse_2
  // current position of the mouse:
  mouse_2.x = [];
  mouse_2.y = [];
  mouse_2.leftButton = [];
  mouse_2.midButton = [];
  mouse_2.rightButton = [];
  mouse_2.time = [];
  mouse_2.clicked_name = [];
  gotValidClick = false; // until a click is received
  // keep track of which components have finished
  training_choice_clickComponents = [];
  training_choice_clickComponents.push(cross_2);
  training_choice_clickComponents.push(cue_sound_2);
  training_choice_clickComponents.push(mouse_2);
  training_choice_clickComponents.push(sure_2);
  training_choice_clickComponents.push(risk_2);
  training_choice_clickComponents.push(reward_2);
  training_choice_clickComponents.push(selector_risk_2);
  training_choice_clickComponents.push(selector_sure_2);
  training_choice_clickComponents.push(selector_reward_2);
  
  training_choice_clickComponents.forEach( function(thisComponent) {
    if ('status' in thisComponent)
      thisComponent.status = PsychoJS.Status.NOT_STARTED;
     });
  
  return Scheduler.Event.NEXT;
}

var frameRemains;
var prevButtonState;
function training_choice_clickRoutineEachFrame() {
  //------Loop for each frame of Routine 'training_choice_click'-------
  let continueRoutine = true; // until we're told otherwise
  // get current time
  t = training_choice_clickClock.getTime();
  frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
  // update/draw components on each frame
  
  // *cross_2* updates
  if (t >= 0 && cross_2.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    cross_2.tStart = t;  // (not accounting for frame time here)
    cross_2.frameNStart = frameN;  // exact frame index
    cross_2.setAutoDraw(true);
  }

  frameRemains = 0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
  if (cross_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
    cross_2.setAutoDraw(false);
  }
  // start/stop cue_sound_2
  if (t >= 0.5 && cue_sound_2.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    cuesound_start = globalClock.getTime();
    cue_sound_2.tStart = t;  // (not accounting for frame time here)
    cue_sound_2.frameNStart = frameN;  // exact frame index
    psychoJS.window.callOnFlip(function(){ cue_sound_2.play(); });  // screen flip
    cue_sound_2.status = PsychoJS.Status.STARTED;
  }
  frameRemains = 0.5 + 2 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
  if (cue_sound_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
    if (2 > 0.5) {  cue_sound_2.stop();  // stop the sound (if longer than duration)
      cue_sound_2.status = PsychoJS.Status.FINISHED;
    }
  }
  if ((forced === 0)) {
      sure_2.opacity = 1;
  }
  if (((((sure_2.contains(mouse) && mouse.getPressed()[0] === 1) && (made_risk_choice === false)) && (made_sure_choice === false)) && (forced === 0))) {
      click_choice = t;
      psychoJS.experiment.addData("click_choice", click_choice);
      selector_sure_2.opacity = 1;
      reward_2.opacity = 1;
      made_sure_choice = true;
      psychoJS.experiment.addData("risk_choice", 0);
      score = sure_amount;
      psychoJS.experiment.addData("score", sure_amount);
  } else {
      if ((((risk_2.contains(mouse) && mouse.getPressed()[0] === 1) && (made_risk_choice === false)) && (made_sure_choice === false))) {
          click_choice = t;
          psychoJS.experiment.addData("click_choice", click_choice);
          selector_risk_2.opacity = 1;
          reward_2.opacity = 1;
          made_risk_choice = true;
          psychoJS.experiment.addData("risk_choice", 1);
          score = (risk_amount * risk_outcome);
          psychoJS.experiment.addData("score", score);
      } else {
          if (((made_risk_choice === true) || (made_sure_choice === true))) {
              if (reward_2.contains(mouse) && mouse.getPressed()[0] === 1) {
                  click_reward = t;
                  psychoJS.experiment.addData("click_reward", click_reward);
                  selector_risk_2.opacity = 0;
                  selector_sure_2.opacity = 0;
                  selector_reward_2.opacity = 1;
                  clock.reset();
                  while ((clock.getTime() < 0.5)) {
                      continueRoutine = true;
                  }
                  continueRoutine = false;
              }
          }
      }
  }
  
  // *mouse_2* updates
  if (t >= 2 && mouse_2.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    stimuli_start = globalClock.getTime();
    mouse_2.tStart = t;  // (not accounting for frame time here)
    mouse_2.frameNStart = frameN;  // exact frame index
    mouse_2.status = PsychoJS.Status.STARTED;
    mouse_2.mouseClock.reset();
    prevButtonState = mouse_2.getPressed();  // if button is down already this ISN'T a new click
    }
  if (mouse_2.status === PsychoJS.Status.STARTED) {  // only update if started and not finished!
    let buttons = mouse_2.getPressed();
    if (!buttons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
      prevButtonState = buttons;
      if (buttons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
        const xys = mouse_2.getPos();
        mouse_2.x.push(xys[0]);
        mouse_2.y.push(xys[1]);
        mouse_2.leftButton.push(buttons[0]);
        mouse_2.midButton.push(buttons[1]);
        mouse_2.rightButton.push(buttons[2]);
        mouse_2.time.push(mouse_2.mouseClock.getTime());
        // check if the mouse was inside our 'clickable' objects
        gotValidClick = false;
        for (const obj of [sure_2, risk_2, reward_2]) {
          if (obj.contains(mouse_2)) {
            gotValidClick = true;
            mouse_2.clicked_name.push(obj.name)
          }
        }
      }
    }
  }
  
  // *sure_2* updates
  if (t >= 2 && sure_2.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    sure_2.tStart = t;  // (not accounting for frame time here)
    sure_2.frameNStart = frameN;  // exact frame index
    sure_2.setAutoDraw(true);
  }

  
  // *risk_2* updates
  if (t >= 2 && risk_2.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    risk_2.tStart = t;  // (not accounting for frame time here)
    risk_2.frameNStart = frameN;  // exact frame index
    risk_2.setAutoDraw(true);
  }

  
  // *reward_2* updates
  if (t >= 2 && reward_2.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    reward_2.tStart = t;  // (not accounting for frame time here)
    reward_2.frameNStart = frameN;  // exact frame index
    reward_2.setAutoDraw(true);
  }

  
  // *selector_risk_2* updates
  if (t >= 2 && selector_risk_2.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    selector_risk_2.tStart = t;  // (not accounting for frame time here)
    selector_risk_2.frameNStart = frameN;  // exact frame index
    selector_risk_2.setAutoDraw(true);
  }

  
  // *selector_sure_2* updates
  if (t >= 2 && selector_sure_2.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    selector_sure_2.tStart = t;  // (not accounting for frame time here)
    selector_sure_2.frameNStart = frameN;  // exact frame index
    selector_sure_2.setAutoDraw(true);
  }

  
  // *selector_reward_2* updates
  if (t >= 2 && selector_reward_2.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    selector_reward_2.tStart = t;  // (not accounting for frame time here)
    selector_reward_2.frameNStart = frameN;  // exact frame index
    selector_reward_2.setAutoDraw(true);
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
  training_choice_clickComponents.forEach( function(thisComponent) {
    if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
      continueRoutine = true;
    }});
  
  // refresh the screen if continuing
  if (continueRoutine) {
    return Scheduler.Event.FLIP_REPEAT;
  }
  else {
    return Scheduler.Event.NEXT;
  }
}


function training_choice_clickRoutineEnd() {
  //------Ending Routine 'training_choice_click'-------
  training_choice_clickComponents.forEach( function(thisComponent) {
    if (typeof thisComponent.setAutoDraw === 'function') {
      thisComponent.setAutoDraw(false);
    }});
  cue_sound_2.stop();  // ensure sound has stopped at end of routine
  psychoJS.experiment.addData("fixcross_start", fixcross_start);
  psychoJS.experiment.addData("cuesound_start", cuesound_start);
  psychoJS.experiment.addData("stimuli_start", stimuli_start);

  // store data for thisExp (ExperimentHandler)
  psychoJS.experiment.addData('mouse_2.x', mouse_2.x);
  psychoJS.experiment.addData('mouse_2.y', mouse_2.y);
  psychoJS.experiment.addData('mouse_2.leftButton', mouse_2.leftButton);
  psychoJS.experiment.addData('mouse_2.midButton', mouse_2.midButton);
  psychoJS.experiment.addData('mouse_2.rightButton', mouse_2.rightButton);
  psychoJS.experiment.addData('mouse_2.time', mouse_2.time);
  psychoJS.experiment.addData('mouse_2.clicked_name', mouse_2.clicked_name);
  
  // the Routine "training_choice_click" was not non-slip safe, so reset the non-slip timer
  routineTimer.reset();
  
  return Scheduler.Event.NEXT;
}

var training_reward_screenComponents;
function training_reward_screenRoutineBegin() {
  //------Prepare to start Routine 'training_reward_screen'-------
  reward_start = globalClock.getTime();
  t = 0;
  training_reward_screenClock.reset(); // clock
  frameN = -1;
  // update component parameters for each repeat
  coin_r2.setSize([0.05, 0.01 + mag*0.005]);
  coin_r2.setImage(coin_risk);
  coin_s2.setImage(coin_sure);
  risk_circle_2.setImage(reward_circle);
  sure_sound_2.secs=2.75;
  sure_sound_2.setVolume(0);
  risk_sound_2 = new Sound({
    win: psychoJS.window,
    value: risk_reward_sound,
    secs: 2.75,
    });
  risk_sound_2.secs=2.75;
  risk_sound_2.setVolume(0);
  risk_circle_2.opacity = 0;
  sure_circle_2.opacity = 0;
  coin_bag_2.opacity = 0;
  coin_r2.opacity = 0;
  coin_s2.opacity = 0;
  if (made_risk_choice) {
      risk_circle_2.opacity = 1;
      if ((score !== 0)) {
          coin_r2.opacity = 1;
          coin_bag_2.opacity = 1;
          risk_sound_2.setVolume(1);
          risk_sound_2.play();
      }
  } else {
      sure_circle_2.opacity = 1;
      coin_s2.opacity = 1;
      coin_bag_2.opacity = 1;
      sure_sound_2.setVolume(1);
      sure_sound_2.play();
  }
  
  // keep track of which components have finished
  training_reward_screenComponents = [];
  training_reward_screenComponents.push(coin_r2);
  training_reward_screenComponents.push(coin_s2);
  training_reward_screenComponents.push(coin_bag_2);
  training_reward_screenComponents.push(sure_circle_2);
  training_reward_screenComponents.push(risk_circle_2);
  training_reward_screenComponents.push(sure_sound_2);
  training_reward_screenComponents.push(risk_sound_2);
  
  training_reward_screenComponents.forEach( function(thisComponent) {
    if ('status' in thisComponent)
      thisComponent.status = PsychoJS.Status.NOT_STARTED;
     });
  
  return Scheduler.Event.NEXT;
}


function training_reward_screenRoutineEachFrame() {
  //------Loop for each frame of Routine 'training_reward_screen'-------
  let continueRoutine = true; // until we're told otherwise
  // get current time
  t = training_reward_screenClock.getTime();
  frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
  // update/draw components on each frame
  
  // *coin_r2* updates
  if (t >= 0.0 && coin_r2.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    coin_r2.tStart = t;  // (not accounting for frame time here)
    coin_r2.frameNStart = frameN;  // exact frame index
    coin_r2.setAutoDraw(true);
  }

  
  // *coin_s2* updates
  if (t >= 0.0 && coin_s2.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    coin_s2.tStart = t;  // (not accounting for frame time here)
    coin_s2.frameNStart = frameN;  // exact frame index
    coin_s2.setAutoDraw(true);
  }

  
  // *coin_bag_2* updates
  if (t >= 0 && coin_bag_2.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    coin_bag_2.tStart = t;  // (not accounting for frame time here)
    coin_bag_2.frameNStart = frameN;  // exact frame index
    coin_bag_2.setAutoDraw(true);
  }

  
  // *sure_circle_2* updates
  if (t >= 0.0 && sure_circle_2.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    sure_circle_2.tStart = t;  // (not accounting for frame time here)
    sure_circle_2.frameNStart = frameN;  // exact frame index
    sure_circle_2.setAutoDraw(true);
  }

  
  // *risk_circle_2* updates
  if (t >= 0.0 && risk_circle_2.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    risk_circle_2.tStart = t;  // (not accounting for frame time here)
    risk_circle_2.frameNStart = frameN;  // exact frame index
    risk_circle_2.setAutoDraw(true);
  }

  // start/stop sure_sound_2
  if (t >= 0.0 && sure_sound_2.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    sure_sound_2.tStart = t;  // (not accounting for frame time here)
    sure_sound_2.frameNStart = frameN;  // exact frame index
    psychoJS.window.callOnFlip(function(){ sure_sound_2.play(); });  // screen flip
    sure_sound_2.status = PsychoJS.Status.STARTED;
  }
  frameRemains = 0.0 + 2.75 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
  if (sure_sound_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
    if (2.75 > 0.5) {  sure_sound_2.stop();  // stop the sound (if longer than duration)
      sure_sound_2.status = PsychoJS.Status.FINISHED;
    }
  }
  // start/stop risk_sound_2
  if (t >= 0.0 && risk_sound_2.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    risk_sound_2.tStart = t;  // (not accounting for frame time here)
    risk_sound_2.frameNStart = frameN;  // exact frame index
    psychoJS.window.callOnFlip(function(){ risk_sound_2.play(); });  // screen flip
    risk_sound_2.status = PsychoJS.Status.STARTED;
  }
  frameRemains = 0.0 + 2.75 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
  if (risk_sound_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
    if (2.75 > 0.5) {  risk_sound_2.stop();  // stop the sound (if longer than duration)
      risk_sound_2.status = PsychoJS.Status.FINISHED;
    }
  }
  if ((risk_sound_2.status === PsychoJS.Status.FINISHED)) {
      continueRoutine = false;
  } else {
      if ((sure_sound_2.status === PsychoJS.Status.FINISHED)) {
          continueRoutine = false;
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
  training_reward_screenComponents.forEach( function(thisComponent) {
    if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
      continueRoutine = true;
    }});
  
  // refresh the screen if continuing
  if (continueRoutine) {
    return Scheduler.Event.FLIP_REPEAT;
  }
  else {
    return Scheduler.Event.NEXT;
  }
}


function training_reward_screenRoutineEnd() {
  //------Ending Routine 'training_reward_screen'-------
  training_reward_screenComponents.forEach( function(thisComponent) {
    if (typeof thisComponent.setAutoDraw === 'function') {
      thisComponent.setAutoDraw(false);
    }});
  sure_sound_2.stop();  // ensure sound has stopped at end of routine
  risk_sound_2.stop();  // ensure sound has stopped at end of routine
  psychoJS.experiment.addData("reward_start", reward_start);
  
  // the Routine "training_reward_screen" was not non-slip safe, so reset the non-slip timer
  routineTimer.reset();
  
  return Scheduler.Event.NEXT;
}

var instructions_aftertrainingComponents;
function instructions_aftertrainingRoutineBegin() {
  //------Prepare to start Routine 'instructions_aftertraining'-------
  instr_c3_start = globalClock.getTime();
  t = 0;
  instructions_aftertrainingClock.reset(); // clock
  frameN = -1;
  // update component parameters for each repeat
  instr_c3_atr_key_resp.keys = undefined;
  instr_c3_atr_key_resp.rt = undefined;
  // keep track of which components have finished
  instructions_aftertrainingComponents = [];
  instructions_aftertrainingComponents.push(instruction_continue_3);
  instructions_aftertrainingComponents.push(instr_c3_atr_key_resp);
  
  instructions_aftertrainingComponents.forEach( function(thisComponent) {
    if ('status' in thisComponent)
      thisComponent.status = PsychoJS.Status.NOT_STARTED;
     });
  
  return Scheduler.Event.NEXT;
}


function instructions_aftertrainingRoutineEachFrame() {
  //------Loop for each frame of Routine 'instructions_aftertraining'-------
  let continueRoutine = true; // until we're told otherwise
  // get current time
  t = instructions_aftertrainingClock.getTime();
  frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
  // update/draw components on each frame
  
  // *instruction_continue_3* updates
  if (t >= 0.0 && instruction_continue_3.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    instruction_continue_3.tStart = t;  // (not accounting for frame time here)
    instruction_continue_3.frameNStart = frameN;  // exact frame index
    instruction_continue_3.setAutoDraw(true);
  }

  
  // *instr_c3_atr_key_resp* updates
  if (t >= 0.0 && instr_c3_atr_key_resp.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    instr_c3_atr_key_resp.tStart = t;  // (not accounting for frame time here)
    instr_c3_atr_key_resp.frameNStart = frameN;  // exact frame index
    // keyboard checking is just starting
    psychoJS.window.callOnFlip(function() { instr_c3_atr_key_resp.clock.reset(); });  // t=0 on next screen flip
    psychoJS.window.callOnFlip(function() { instr_c3_atr_key_resp.start(); }); // start on screen flip
    psychoJS.window.callOnFlip(function() { instr_c3_atr_key_resp.clearEvents(); });
  }

  if (instr_c3_atr_key_resp.status === PsychoJS.Status.STARTED) {
    let theseKeys = instr_c3_atr_key_resp.getKeys({keyList: ['space'], waitRelease: false});
    
    // check for quit:
    if (theseKeys.length > 0 && theseKeys[0].name === 'escape') {
      psychoJS.experiment.experimentEnded = true;
    }
    
    if (theseKeys.length > 0) {  // at least one key was pressed
      if (instr_c3_atr_key_resp.keys === undefined) {  // then this was the first keypress
        instr_c3_atr_key_resp.keys = theseKeys[0].name;  // just the first key pressed
        instr_c3_atr_key_resp.rt = theseKeys[0].rt;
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
  instructions_aftertrainingComponents.forEach( function(thisComponent) {
    if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
      continueRoutine = true;
    }});
  
  // refresh the screen if continuing
  if (continueRoutine) {
    return Scheduler.Event.FLIP_REPEAT;
  }
  else {
    return Scheduler.Event.NEXT;
  }
}


function instructions_aftertrainingRoutineEnd() {
  //------Ending Routine 'instructions_aftertraining'-------
  instructions_aftertrainingComponents.forEach( function(thisComponent) {
    if (typeof thisComponent.setAutoDraw === 'function') {
      thisComponent.setAutoDraw(false);
    }});
  psychoJS.experiment.addData('instr_c3_atr_key_resp.keys', instr_c3_atr_key_resp.keys);
  if (typeof instr_c3_atr_key_resp.keys !== undefined) {  // we had a response
      psychoJS.experiment.addData('instr_c3_atr_key_resp.rt', instr_c3_atr_key_resp.rt);
      routineTimer.reset();
      }
  
  instr_c3_atr_key_resp.stop();
  psychoJS.experiment.addData("instr_c3_start", instr_c3_start);
  
  // the Routine "instructions_aftertraining" was not non-slip safe, so reset the non-slip timer
  routineTimer.reset();
  
  return Scheduler.Event.NEXT;
}

var free_choice_clickComponents;
function free_choice_clickRoutineBegin() {
  //------Prepare to start Routine 'free_choice_click'-------
  fixcross_start = globalClock.getTime();
  t = 0;
  free_choice_clickClock.reset(); // clock
  frameN = -1;
  // update component parameters for each repeat
  cue_sound = new Sound({
    win: psychoJS.window,
    value: sound_cue,
    secs: 2,
    });
  cue_sound.secs=2;
  cue_sound.setVolume(0.5);
  score = 0;
  selector_reward.opacity = 0;
  reward.opacity = 0;
  end_routine = false;
  made_risk_choice = false;
  made_sure_choice = false;
  click_choice = 0;
  click_reward = 0;
  dur = cue_sound.getDuration();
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
  // keep track of which components have finished
  free_choice_clickComponents = [];
  free_choice_clickComponents.push(cross);
  free_choice_clickComponents.push(cue_sound);
  free_choice_clickComponents.push(mouse);
  free_choice_clickComponents.push(sure);
  free_choice_clickComponents.push(risk);
  free_choice_clickComponents.push(reward);
  free_choice_clickComponents.push(selector_risk);
  free_choice_clickComponents.push(selector_sure);
  free_choice_clickComponents.push(selector_reward);
  
  free_choice_clickComponents.forEach( function(thisComponent) {
    if ('status' in thisComponent)
      thisComponent.status = PsychoJS.Status.NOT_STARTED;
     });
  
  return Scheduler.Event.NEXT;
}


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
  // start/stop cue_sound
  if (t >= 0.5 && cue_sound.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    cuesound_start = globalClock.getTime();
    cue_sound.tStart = t;  // (not accounting for frame time here)
    cue_sound.frameNStart = frameN;  // exact frame index
    psychoJS.window.callOnFlip(function(){ cue_sound.play(); });  // screen flip
    cue_sound.status = PsychoJS.Status.STARTED;
  }
  frameRemains = 0.5 + 2 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
  if (cue_sound.status === PsychoJS.Status.STARTED && t >= frameRemains) {
    if (2 > 0.5) {  cue_sound.stop();  // stop the sound (if longer than duration)
      cue_sound.status = PsychoJS.Status.FINISHED;
    }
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
  if (t >= 2 && mouse.status === PsychoJS.Status.NOT_STARTED) {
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
  if (t >= 2 && sure.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    sure.tStart = t;  // (not accounting for frame time here)
    sure.frameNStart = frameN;  // exact frame index
    sure.setAutoDraw(true);
  }

  
  // *risk* updates
  if (t >= 2 && risk.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    risk.tStart = t;  // (not accounting for frame time here)
    risk.frameNStart = frameN;  // exact frame index
    risk.setAutoDraw(true);
  }

  
  // *reward* updates
  if (t >= 2 && reward.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    reward.tStart = t;  // (not accounting for frame time here)
    reward.frameNStart = frameN;  // exact frame index
    reward.setAutoDraw(true);
  }

  
  // *selector_risk* updates
  if (t >= 2 && selector_risk.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    selector_risk.tStart = t;  // (not accounting for frame time here)
    selector_risk.frameNStart = frameN;  // exact frame index
    selector_risk.setAutoDraw(true);
  }

  
  // *selector_sure* updates
  if (t >= 2 && selector_sure.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    selector_sure.tStart = t;  // (not accounting for frame time here)
    selector_sure.frameNStart = frameN;  // exact frame index
    selector_sure.setAutoDraw(true);
  }

  
  // *selector_reward* updates
  if (t >= 2 && selector_reward.status === PsychoJS.Status.NOT_STARTED) {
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
  free_choice_clickComponents.forEach( function(thisComponent) {
    if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
      continueRoutine = true;
    }});
  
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
  free_choice_clickComponents.forEach( function(thisComponent) {
    if (typeof thisComponent.setAutoDraw === 'function') {
      thisComponent.setAutoDraw(false);
    }});
  cue_sound.stop();  // ensure sound has stopped at end of routine
  psychoJS.experiment.addData("fixcross_start", fixcross_start);
  psychoJS.experiment.addData("cuesound_start", cuesound_start);
  psychoJS.experiment.addData("stimuli_start", stimuli_start);
  psychoJS.experiment.addData("total", total);
 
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

var reward_screenComponents;
function reward_screenRoutineBegin() {
  //------Prepare to start Routine 'reward_screen'-------
  reward_start = globalClock.getTime();
  t = 0;
  reward_screenClock.reset(); // clock
  frameN = -1;
  // update component parameters for each repeat
  coin_r.setSize([0.05, 0.01 + mag*0.005]);
  coin_r.setImage(coin_risk);
  coin_s.setImage(coin_sure);
  risk_circle.setImage(reward_circle);
  sure_sound.secs=2.75;
  sure_sound.setVolume(0);
  risk_sound = new Sound({
    win: psychoJS.window,
    value: risk_reward_sound,
    secs: 2.75,
    });
  risk_sound.secs=2.75;
  risk_sound.setVolume(0);
  risk_circle.opacity = 0;
  sure_circle.opacity = 0;
  coin_bag.opacity = 0;
  coin_r.opacity = 0;
  coin_s.opacity = 0;
  if (made_risk_choice) {
      risk_circle.opacity = 1;
      if ((score !== 0)) {
          coin_r.opacity = 1;
          coin_bag.opacity = 1;
          risk_sound.setVolume(1);
          risk_sound.play();
      }
  } else {
      sure_circle.opacity = 1;
      coin_s.opacity = 1;
      coin_bag.opacity = 1;
      sure_sound.setVolume(1);
      sure_sound.play();
  }
  
  // keep track of which components have finished
  reward_screenComponents = [];
  reward_screenComponents.push(coin_r);
  reward_screenComponents.push(coin_s);
  reward_screenComponents.push(coin_bag);
  reward_screenComponents.push(sure_circle);
  reward_screenComponents.push(risk_circle);
  reward_screenComponents.push(sure_sound);
  reward_screenComponents.push(risk_sound);
  
  reward_screenComponents.forEach( function(thisComponent) {
    if ('status' in thisComponent)
      thisComponent.status = PsychoJS.Status.NOT_STARTED;
     });
  
  return Scheduler.Event.NEXT;
}


function reward_screenRoutineEachFrame() {
  //------Loop for each frame of Routine 'reward_screen'-------
  let continueRoutine = true; // until we're told otherwise
  // get current time
  t = reward_screenClock.getTime();
  frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
  // update/draw components on each frame
  
  // *coin_r* updates
  if (t >= 0.0 && coin_r.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    coin_r.tStart = t;  // (not accounting for frame time here)
    coin_r.frameNStart = frameN;  // exact frame index
    coin_r.setAutoDraw(true);
  }

  
  // *coin_s* updates
  if (t >= 0.0 && coin_s.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    coin_s.tStart = t;  // (not accounting for frame time here)
    coin_s.frameNStart = frameN;  // exact frame index
    coin_s.setAutoDraw(true);
  }

  
  // *coin_bag* updates
  if (t >= 0.0 && coin_bag.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    coin_bag.tStart = t;  // (not accounting for frame time here)
    coin_bag.frameNStart = frameN;  // exact frame index
    coin_bag.setAutoDraw(true);
  }

  
  // *sure_circle* updates
  if (t >= 0.0 && sure_circle.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    sure_circle.tStart = t;  // (not accounting for frame time here)
    sure_circle.frameNStart = frameN;  // exact frame index
    sure_circle.setAutoDraw(true);
  }

  
  // *risk_circle* updates
  if (t >= 0.0 && risk_circle.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    risk_circle.tStart = t;  // (not accounting for frame time here)
    risk_circle.frameNStart = frameN;  // exact frame index
    risk_circle.setAutoDraw(true);
  }

  // start/stop sure_sound
  if (t >= 0.0 && sure_sound.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    sure_sound.tStart = t;  // (not accounting for frame time here)
    sure_sound.frameNStart = frameN;  // exact frame index
    psychoJS.window.callOnFlip(function(){ sure_sound.play(); });  // screen flip
    sure_sound.status = PsychoJS.Status.STARTED;
  }
  frameRemains = 0.0 + 2.75 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
  if (sure_sound.status === PsychoJS.Status.STARTED && t >= frameRemains) {
    if (2.75 > 0.5) {  sure_sound.stop();  // stop the sound (if longer than duration)
      sure_sound.status = PsychoJS.Status.FINISHED;
    }
  }
  // start/stop risk_sound
  if (t >= 0.0 && risk_sound.status === PsychoJS.Status.NOT_STARTED) {
    // keep track of start time/frame for later
    risk_sound.tStart = t;  // (not accounting for frame time here)
    risk_sound.frameNStart = frameN;  // exact frame index
    psychoJS.window.callOnFlip(function(){ risk_sound.play(); });  // screen flip
    risk_sound.status = PsychoJS.Status.STARTED;
  }
  frameRemains = 0.0 + 2.75 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
  if (risk_sound.status === PsychoJS.Status.STARTED && t >= frameRemains) {
    if (2.75 > 0.5) {  risk_sound.stop();  // stop the sound (if longer than duration)
      risk_sound.status = PsychoJS.Status.FINISHED;
    }
  }
  if ((risk_sound.status === PsychoJS.Status.FINISHED)) {
      continueRoutine = false;
  } else {
      if ((sure_sound.status === PsychoJS.Status.FINISHED)) {
          continueRoutine = false;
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
  reward_screenComponents.forEach( function(thisComponent) {
    if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
      continueRoutine = true;
    }});
  
  // refresh the screen if continuing
  if (continueRoutine) {
    return Scheduler.Event.FLIP_REPEAT;
  }
  else {
    return Scheduler.Event.NEXT;
  }
}


function reward_screenRoutineEnd() {
  //------Ending Routine 'reward_screen'-------
  reward_screenComponents.forEach( function(thisComponent) {
    if (typeof thisComponent.setAutoDraw === 'function') {
      thisComponent.setAutoDraw(false);
    }});
  sure_sound.stop();  // ensure sound has stopped at end of routine
  risk_sound.stop();  // ensure sound has stopped at end of routine
  psychoJS.experiment.addData("reward_start", reward_start);
  
  // the Routine "reward_screen" was not non-slip safe, so reset the non-slip timer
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
  routineTimer.add(5.000000);
  // update component parameters for each repeat
  scoreText="This is the end of the experiment. \n\nYou earned  " + total.toFixed(2) + " coins\n\nThank you for your participation!";
  totalScoretext.setText(scoreText);
  // keep track of which components have finished
  total_scoreComponents = [];
  total_scoreComponents.push(totalScoretext);
  
  total_scoreComponents.forEach( function(thisComponent) {
    if ('status' in thisComponent)
      thisComponent.status = PsychoJS.Status.NOT_STARTED;
     });
  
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

  frameRemains = 0.0 + 5.0 - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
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
  total_scoreComponents.forEach( function(thisComponent) {
    if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
      continueRoutine = true;
    }});
  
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
  total_scoreComponents.forEach( function(thisComponent) {
    if (typeof thisComponent.setAutoDraw === 'function') {
      thisComponent.setAutoDraw(false);
    }});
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