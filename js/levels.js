/* =====================================================
   levels.js
   Level versions of each training session.
   Intermediate is the normal session in data.js.
   Beginner and advanced are written here.
   ===================================================== */

const LEVEL_SESSIONS = {

  "full-back": {
    speed: {
      beginner: { exercises: [
        { name: "Acceleration sprints", detail: "4 x 15m from a standing start. Walk back to recover, about 90 seconds." },
        { name: "Flying sprints", detail: "3 x 20m, building up to a fast (not all-out) pace. Rest 2 minutes." },
        { name: "Backpedal and sprint", detail: "3 x (10m backwards, turn, 10m sprint forwards)." }
      ] },
      advanced: { exercises: [
        { name: "Acceleration sprints", detail: "8 x 20m from a standing start. Walk back for 45 seconds." },
        { name: "Flying sprints", detail: "6 x 30m, building to top speed. Rest 75 seconds." },
        { name: "Backpedal and sprint", detail: "6 x (15m backwards, turn, 15m sprint forwards)." },
        { name: "Overlap runs", detail: "Jog 10m, then sprint 30m along the touchline. 8 reps." }
      ] }
    },
    endurance: {
      beginner: { exercises: [
        { name: "Walk-jog intervals", detail: "4 x 1 minute easy running, then 2 minutes walking." },
        { name: "Shuttle runs", detail: "10m out and back, 3 times without stopping. Rest 90 seconds. Repeat 3 times." },
        { name: "Easy base jog", detail: "10-15 minutes at a comfortable pace." }
      ] },
      advanced: { exercises: [
        { name: "Interval runs", detail: "8 x 1 minute hard running, 45 seconds walking between." },
        { name: "Shuttle runs", detail: "20m out and back 5 times without stopping. Rest 45 seconds. Repeat 6 times." },
        { name: "Tempo run", detail: "20 minutes at a pace where you can speak in short sentences." }
      ] }
    },
    strength: {
      beginner: { exercises: [
        { name: "Squats", detail: "8 slow reps. Keep your chest up and knees in line with your toes." },
        { name: "Walking lunges", detail: "6 steps each leg, short steps, hold a wall if needed." },
        { name: "Single-leg calf raises", detail: "8 each leg, holding a wall for balance." },
        { name: "Plank", detail: "Hold for 15 to 20 seconds." }
      ] },
      advanced: { exercises: [
        { name: "Squats", detail: "15 reps, pausing for 2 seconds at the bottom." },
        { name: "Walking lunges", detail: "12 steps each leg, keeping the front knee over the ankle." },
        { name: "Single-leg calf raises", detail: "15 each leg, lowering slowly on the way down." },
        { name: "Plank", detail: "Hold for 40 seconds, then 25 seconds each side for a side plank." }
      ] }
    },
    agility: {
      beginner: { exercises: [
        { name: "Side-shuffle cones", detail: "4 cones, 2m apart. Shuffle through facing forward. 3 rounds." },
        { name: "Zig-zag runs", detail: "Run a zig-zag through 4 cones at a steady pace. 3 rounds." },
        { name: "Jockeying drill", detail: "A partner dribbles slowly at you. Back up on your toes for 20 seconds. 3 rounds." }
      ] },
      advanced: { exercises: [
        { name: "Side-shuffle cones", detail: "6 cones, 2m apart. Shuffle through facing forward, then turn. 5 rounds." },
        { name: "Zig-zag runs", detail: "Run a zig-zag through 8 cones as fast as you can. 5 rounds." },
        { name: "Jockeying drill", detail: "A partner dribbles at you with changes of direction. Back up on your toes for 45 seconds. 5 rounds." }
      ] }
    }
  },

  "centre-back": {
    speed: {
      beginner: { exercises: [
        { name: "Short sprints", detail: "5 x 10m from a standing start. Walk back to recover." },
        { name: "Turn and chase", detail: "Jog forwards, turn on a signal and sprint 15m. 4 reps." },
        { name: "Backpedal to sprint", detail: "3 x (8m backwards, turn, 10m sprint)." }
      ] },
      advanced: { exercises: [
        { name: "Short sprints", detail: "8 x 10m from a standing start. Walk back for 30 seconds." },
        { name: "Turn and chase", detail: "Jog forwards, turn on a signal and sprint 20m. 8 reps." },
        { name: "Backpedal to sprint", detail: "6 x (10m backwards, turn, 20m sprint)." }
      ] }
    },
    endurance: {
      beginner: { exercises: [
        { name: "Walk-jog intervals", detail: "4 x 1 minute steady running, then 2 minutes walking." },
        { name: "Shuttle runs", detail: "10m, then 20m out and back. Rest 90 seconds. Repeat 3 times." },
        { name: "Easy base jog", detail: "10 minutes at a comfortable pace." }
      ] },
      advanced: { exercises: [
        { name: "Interval runs", detail: "6 x 1 minute steady-hard running, 60 seconds walking between." },
        { name: "Shuttle runs", detail: "10m, 20m and 30m out and back. Rest 45 seconds. Repeat 5 times." },
        { name: "Tempo run", detail: "20 minutes at a pace where you can speak in short sentences." }
      ] }
    },
    strength: {
      beginner: { exercises: [
        { name: "Squats", detail: "8 slow reps. Keep your chest up." },
        { name: "Glute bridges", detail: "10 reps, squeezing at the top." },
        { name: "Soft-landing jumps", detail: "4 small jumps, landing softly on both feet with bent knees." },
        { name: "Plank", detail: "Hold for 15 seconds." }
      ] },
      advanced: { exercises: [
        { name: "Squats", detail: "12 reps, pausing for 2 seconds at the bottom." },
        { name: "Step-ups", detail: "12 each leg. Drive through your heel." },
        { name: "Glute bridges", detail: "15 reps, holding for 2 seconds at the top." },
        { name: "Soft-landing jumps", detail: "8 jumps, landing softly with bent knees each time." },
        { name: "Plank and side plank", detail: "Hold 30 seconds each side." }
      ] }
    },
    agility: {
      beginner: { exercises: [
        { name: "Side-shuffle and turn", detail: "Shuffle 5m, turn and sprint 5m. 4 reps." },
        { name: "Cone footwork", detail: "Quick feet through 4 cones, then a 5m sprint. 3 rounds." },
        { name: "Header practice", detail: "With a coach, practise timing a jump to meet a gently thrown ball. 6 reps." }
      ] },
      advanced: { exercises: [
        { name: "Side-shuffle and turn", detail: "Shuffle 5m, turn and sprint 10m. 8 reps." },
        { name: "Cone footwork", detail: "Quick feet through 8 cones, then a 10m sprint. 5 rounds." },
        { name: "Header practice", detail: "With a coach, practise timing a jump to meet a thrown ball. 10 reps." }
      ] }
    }
  },

  "midfielder": {
    speed: {
      beginner: { exercises: [
        { name: "Short bursts", detail: "5 x 10m from a jog. Walk back to recover." },
        { name: "Pass and sprint", detail: "Pass to a partner, sprint 15m to receive it back. 4 reps." },
        { name: "Third-man run", detail: "Jog, then sprint 15m into space on a signal. 3 reps." }
      ] },
      advanced: { exercises: [
        { name: "Short bursts", detail: "10 x 15m from a jog. Walk back for 30 seconds." },
        { name: "Pass and sprint", detail: "Pass to a partner, sprint 20m to receive it back. 8 reps." },
        { name: "Third-man run", detail: "Jog, then sprint 25m into space on a signal. 6 reps." }
      ] }
    },
    endurance: {
      beginner: { exercises: [
        { name: "Long intervals", detail: "3 x 2 minutes steady-hard running, 2 minutes walking between." },
        { name: "Shuttle runs", detail: "20m out and back 4 times without stopping. Rest 90 seconds. Repeat 3 times." },
        { name: "Steady run", detail: "15 minutes at a pace where you can still talk." }
      ] },
      advanced: { exercises: [
        { name: "Long intervals", detail: "6 x 3 minutes steady-hard running, 1 minute walking between." },
        { name: "Shuttle runs", detail: "20m out and back 6 times without stopping. Rest 45 seconds. Repeat 6 times." },
        { name: "Steady run", detail: "30 minutes at a pace where you can still talk." }
      ] }
    },
    strength: {
      beginner: { exercises: [
        { name: "Squats", detail: "8 slow reps. Keep your chest up." },
        { name: "Reverse lunges", detail: "6 each leg. Keep your front knee over your ankle." },
        { name: "Step-ups", detail: "8 each leg, using a low, sturdy step." },
        { name: "Dead bug", detail: "8 each side, moving slowly with your back flat." }
      ] },
      advanced: { exercises: [
        { name: "Squats", detail: "12 reps, pausing for 2 seconds at the bottom." },
        { name: "Reverse lunges", detail: "12 each leg. Keep your front knee over your ankle." },
        { name: "Step-ups", detail: "12 each leg. Drive through your heel." },
        { name: "Dead bug", detail: "12 each side, moving slowly with your back flat." }
      ] }
    },
    agility: {
      beginner: { exercises: [
        { name: "Dribble and turn", detail: "Dribble 8m, turn, dribble back. 4 reps." },
        { name: "Cone weave", detail: "Weave through 4 cones with the ball at a steady pace. 3 rounds." },
        { name: "Check-and-go", detail: "Jog forwards, check back, then jog away on a signal. 4 reps." }
      ] },
      advanced: { exercises: [
        { name: "Dribble and turn", detail: "Dribble 10m, turn, dribble back at speed. 10 reps." },
        { name: "Cone weave", detail: "Weave through 8 cones with the ball, then pass. 5 rounds." },
        { name: "Check-and-go", detail: "Jog forwards, check back, then sprint away on a signal. 10 reps." }
      ] }
    }
  },

  "goalkeeper": {
    speed: {
      beginner: { exercises: [
        { name: "Short sprints", detail: "5 x 5m from a ready stance. Walk back to recover." },
        { name: "Reaction catches", detail: "A partner throws a ball off a wall for you to catch. 6 reps, 2 rounds." },
        { name: "Jump and catch", detail: "Jump to catch a gently thrown ball. 4 reps." }
      ] },
      advanced: { exercises: [
        { name: "Short sprints", detail: "8 x 5m from a ready stance. Walk back for 30 seconds." },
        { name: "Reaction catches", detail: "A partner throws a ball off a wall for you to catch. 10 reps, 4 rounds." },
        { name: "Sprint to claim", detail: "Start on your line, sprint 10m to claim a cross. 8 reps." },
        { name: "Jump and catch", detail: "Jump to catch a thrown ball at full stretch. 8 reps." }
      ] }
    },
    endurance: {
      beginner: { exercises: [
        { name: "Easy base jog", detail: "10 minutes at a comfortable pace." },
        { name: "Interval runs", detail: "3 x 45 seconds steady running, 90 seconds walking between." },
        { name: "Shuttle runs", detail: "10m out and back for 20 seconds. Rest 90 seconds. Repeat 3 times." }
      ] },
      advanced: { exercises: [
        { name: "Easy base jog", detail: "20 minutes at a comfortable pace." },
        { name: "Interval runs", detail: "6 x 1 minute steady running, 60 seconds walking between." },
        { name: "Shuttle runs", detail: "10m out and back for 40 seconds. Rest 45 seconds. Repeat 6 times." }
      ] }
    },
    strength: {
      beginner: { exercises: [
        { name: "Squats", detail: "8 slow reps. Keep your chest up." },
        { name: "Knee push-ups", detail: "6 reps, keeping your body in a straight line." },
        { name: "Plank", detail: "Hold for 15 seconds." },
        { name: "Single-leg balance", detail: "20 seconds each leg." }
      ] },
      advanced: { exercises: [
        { name: "Squats", detail: "12 reps, pausing for 2 seconds at the bottom." },
        { name: "Push-ups", detail: "10 reps, with your chest close to the floor. Use knee push-ups if your form slips." },
        { name: "Plank", detail: "Hold for 40 seconds." },
        { name: "Single-leg balance", detail: "30 seconds each leg. Close your eyes once it feels steady." }
      ] }
    },
    agility: {
      beginner: { exercises: [
        { name: "Goal-width shuffles", detail: "Shuffle side to side across the goal without crossing your feet. 4 rounds." },
        { name: "Cone footwork", detail: "Quick feet through 4 cones, then set and catch a ball. 3 rounds." },
        { name: "Diving practice", detail: "Only on soft grass or a mat, with a coach there. 3 dives each side." }
      ] },
      advanced: { exercises: [
        { name: "Goal-width shuffles", detail: "Shuffle side to side across the goal without crossing your feet. 6 rounds." },
        { name: "Cone footwork", detail: "Quick feet through 8 cones, then set and catch a ball. 5 rounds." },
        { name: "Diving practice", detail: "Only on soft grass or a mat, with a coach there. 5 dives each side." }
      ] }
    }
  },

  "winger": {
    speed: {
      beginner: { exercises: [
        { name: "Acceleration sprints", detail: "4 x 15m from a standing start. Walk back to recover, about 90 seconds." },
        { name: "Flying sprints", detail: "3 x 20m, building to a fast pace. Rest 2 minutes." },
        { name: "Sprint with the ball", detail: "Push the ball 8m ahead and jog after it. 4 reps." }
      ] },
      advanced: { exercises: [
        { name: "Acceleration sprints", detail: "8 x 20m from a standing start. Walk back for 45 seconds." },
        { name: "Flying sprints", detail: "6 x 30m, building to top speed. Rest 75 seconds." },
        { name: "Sprint with the ball", detail: "Push the ball 10m ahead and sprint after it. 8 reps." },
        { name: "Repeat sprints", detail: "6 x 20m with 25 seconds rest between. Rest 2 minutes, then repeat once." }
      ] }
    },
    endurance: {
      beginner: { exercises: [
        { name: "Walk-jog intervals", detail: "4 x 1 minute hard running, then 2 minutes walking." },
        { name: "Shuttle runs", detail: "20m out and back 3 times without stopping. Rest 90 seconds. Repeat 3 times." },
        { name: "Easy base jog", detail: "12 minutes at a comfortable pace." }
      ] },
      advanced: { exercises: [
        { name: "Interval runs", detail: "8 x 1 minute hard running, 45 seconds walking between." },
        { name: "Shuttle runs", detail: "20m out and back 6 times without stopping. Rest 45 seconds. Repeat 6 times." },
        { name: "Tempo run", detail: "20 minutes at a pace where you can speak in short sentences." }
      ] }
    },
    strength: {
      beginner: { exercises: [
        { name: "Squats", detail: "8 slow reps. Keep your chest up." },
        { name: "Reverse lunges", detail: "6 each leg. Keep your front knee over your ankle." },
        { name: "Single-leg calf raises", detail: "8 each leg, holding a wall for balance." },
        { name: "Glute bridges", detail: "10 reps, squeezing at the top." }
      ] },
      advanced: { exercises: [
        { name: "Squats", detail: "12 reps, pausing for 2 seconds at the bottom." },
        { name: "Reverse lunges", detail: "12 each leg. Keep your front knee over your ankle." },
        { name: "Single-leg calf raises", detail: "15 each leg, lowering slowly on the way down." },
        { name: "Glute bridges", detail: "15 reps, holding for 2 seconds at the top." }
      ] }
    },
    agility: {
      beginner: { exercises: [
        { name: "Dribble and cut", detail: "Dribble at a cone, cut past it and jog 5m. 3 each side." },
        { name: "Zig-zag runs", detail: "Run a zig-zag through 4 cones at a steady pace. 3 rounds." },
        { name: "1v1 practice", detail: "Take on a partner defender slowly for 6 seconds, then swap. 3 rounds." }
      ] },
      advanced: { exercises: [
        { name: "Dribble and cut", detail: "Dribble at a cone, cut sharply past it and sprint 10m. 8 each side." },
        { name: "Zig-zag runs", detail: "Run a zig-zag through 8 cones as fast as you can. 5 rounds." },
        { name: "1v1 practice", detail: "Take on a partner defender at pace for 10 seconds, then swap. 6 rounds." }
      ] }
    }
  },

  "striker": {
    speed: {
      beginner: { exercises: [
        { name: "Short sprints", detail: "5 x 10m from a standing start. Walk back to recover." },
        { name: "Run in behind", detail: "Jog, then sprint 15m onto a pass from a partner. 4 reps." },
        { name: "Sprint and shoot", detail: "Sprint 10m onto a rolled ball and shoot gently. 4 reps." }
      ] },
      advanced: { exercises: [
        { name: "Short sprints", detail: "10 x 10m from a standing start. Walk back for 30 seconds." },
        { name: "Run in behind", detail: "Jog, then sprint 25m onto a pass from a partner. 8 reps." },
        { name: "Sprint and shoot", detail: "Sprint 15m onto a rolled ball and shoot at pace. 8 reps." }
      ] }
    },
    endurance: {
      beginner: { exercises: [
        { name: "Walk-jog intervals", detail: "4 x 1 minute steady running, then 2 minutes walking." },
        { name: "Shuttle runs", detail: "20m out and back 3 times without stopping. Rest 90 seconds. Repeat 3 times." },
        { name: "Easy base jog", detail: "12 minutes at a comfortable pace." }
      ] },
      advanced: { exercises: [
        { name: "Interval runs", detail: "8 x 1 minute hard running, 45 seconds walking between." },
        { name: "Shuttle runs", detail: "20m out and back 6 times without stopping. Rest 45 seconds. Repeat 6 times." },
        { name: "Pressing runs", detail: "10 x 15 second sprints chasing a partner, with 30 seconds rest between." }
      ] }
    },
    strength: {
      beginner: { exercises: [
        { name: "Squats", detail: "8 slow reps. Keep your chest up." },
        { name: "Step-ups", detail: "8 each leg, using a low, sturdy step." },
        { name: "Glute bridges", detail: "10 reps, squeezing at the top." },
        { name: "Plank", detail: "Hold for 15 seconds." }
      ] },
      advanced: { exercises: [
        { name: "Squats", detail: "12 reps, pausing for 2 seconds at the bottom." },
        { name: "Step-ups", detail: "12 each leg. Drive through your heel." },
        { name: "Glute bridges", detail: "15 reps, holding for 2 seconds at the top." },
        { name: "Plank and side plank", detail: "Hold 30 seconds each side." }
      ] }
    },
    agility: {
      beginner: { exercises: [
        { name: "Check and turn", detail: "Jog forwards, check back, turn and jog 5m. 4 reps." },
        { name: "Cone footwork and shot", detail: "Quick feet through 4 cones, then shoot gently. 3 rounds." },
        { name: "Hold-up turn", detail: "With a partner pressing gently, receive the ball, turn and pass. 4 reps." }
      ] },
      advanced: { exercises: [
        { name: "Check and turn", detail: "Jog forwards, check back, turn and sprint 10m. 8 reps." },
        { name: "Cone footwork and shot", detail: "Quick feet through 8 cones, then shoot at pace. 5 rounds." },
        { name: "Hold-up turn", detail: "With a partner pressing, receive the ball, turn and pass. 10 reps." }
      ] }
    }
  },

  "not-sure": {
    speed: {
      beginner: { exercises: [
        { name: "Acceleration sprints", detail: "4 x 15m from a standing start. Walk back to recover." },
        { name: "Flying sprints", detail: "3 x 20m, building to a fast pace. Rest 2 minutes." },
        { name: "Sprint with the ball", detail: "Push the ball 8m ahead and jog after it. 4 reps." }
      ] },
      advanced: { exercises: [
        { name: "Acceleration sprints", detail: "8 x 20m from a standing start. Walk back for 45 seconds." },
        { name: "Flying sprints", detail: "6 x 30m, building to top speed. Rest 75 seconds." },
        { name: "Sprint with the ball", detail: "Push the ball 10m ahead and sprint after it. 8 reps." }
      ] }
    },
    endurance: {
      beginner: { exercises: [
        { name: "Walk-jog intervals", detail: "4 x 1 minute steady running, then 2 minutes walking." },
        { name: "Shuttle runs", detail: "20m out and back 3 times without stopping. Rest 90 seconds. Repeat 3 times." },
        { name: "Steady run", detail: "12 minutes at a pace where you can still talk." }
      ] },
      advanced: { exercises: [
        { name: "Interval runs", detail: "8 x 1 minute hard running, 45 seconds walking between." },
        { name: "Shuttle runs", detail: "20m out and back 6 times without stopping. Rest 45 seconds. Repeat 6 times." },
        { name: "Steady run", detail: "25 minutes at a pace where you can still talk." }
      ] }
    },
    strength: {
      beginner: { exercises: [
        { name: "Squats", detail: "8 slow reps. Keep your chest up." },
        { name: "Walking lunges", detail: "6 steps each leg. Keep your front knee over your ankle." },
        { name: "Glute bridges", detail: "10 reps, squeezing at the top." },
        { name: "Plank", detail: "Hold for 15 seconds." }
      ] },
      advanced: { exercises: [
        { name: "Squats", detail: "12 reps, pausing for 2 seconds at the bottom." },
        { name: "Walking lunges", detail: "12 steps each leg. Keep your front knee over your ankle." },
        { name: "Glute bridges", detail: "15 reps, holding for 2 seconds at the top." },
        { name: "Plank", detail: "Hold for 40 seconds." }
      ] }
    },
    agility: {
      beginner: { exercises: [
        { name: "Side-shuffle cones", detail: "4 cones, 2m apart. Shuffle through facing forward. 3 rounds." },
        { name: "Zig-zag runs", detail: "Run a zig-zag through 4 cones at a steady pace. 3 rounds." },
        { name: "Dribble and turn", detail: "Dribble 8m, turn, dribble back. 4 reps." }
      ] },
      advanced: { exercises: [
        { name: "Side-shuffle cones", detail: "6 cones, 2m apart. Shuffle through facing forward, then turn. 5 rounds." },
        { name: "Zig-zag runs", detail: "Run a zig-zag through 8 cones as fast as you can. 5 rounds." },
        { name: "Dribble and turn", detail: "Dribble 10m, turn, dribble back at speed. 10 reps." }
      ] }
    }
  }

};