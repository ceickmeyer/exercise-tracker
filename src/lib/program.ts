// The weekly program. Each exercise is one card; `sets` (if > 1) gives it tappable set dots.

export type Exercise = {
	id: string; // unique across the whole program (log keys use it)
	name: string;
	weight?: string; // e.g. "2×25s"
	sets?: number; // number of tappable sets/rounds; omitted = single check
	target?: string; // e.g. "4 × 10–15"
	how?: string;
};

export type Section = { title: string; note?: string; items: Exercise[] };
export type Day = { n: number; title: string; short: string; sections: Section[] };

// Descriptions reused on several days ("see Day 2" in the original plan).
const HOW = {
	floorPress:
		'Lie on your back with your knees bent and feet flat, holding a dumbbell in each hand above your chest. Your palms can face your feet or each other. Lower the weights slowly for a 3-count until your upper arms touch the floor, with elbows about 45° from your body, not flared straight out. Pause briefly, then press back up. The floor stops your shoulders from overstretching, so this is a safe bench press substitute.',
	pushups:
		"Put your hands a little wider than your shoulders and keep your body in a straight line from head to heels. Squeeze your glutes and abs so your hips don't sag. Lower until your chest is a few inches from the floor, elbows angled back about 45°, then push the floor away. If that's too hard, put your hands on a couch (incline). If it's too easy, put your feet on the couch (decline).",
	lateral:
		"Stand holding the dumbbells at your sides with a slight bend in your elbows. Raise your arms out to the sides until they're level with your shoulders, leading with your elbows, as if pouring out two pitchers. Lower slowly. Don't shrug or swing. When you can't do full reps anymore, keep going with small half-range lifts until you can't lift at all.",
	doorwayPec:
		'Put your forearm on a door frame with your elbow at shoulder height. Step through gently until you feel a stretch across your chest. Hold 30–45 sec per side.',
	rower:
		"Each stroke goes in this order: legs, then body, then arms. Push with your legs first. Once they're almost straight, lean back slightly, then pull the handle to your lower ribs with your elbows going back past your body. Coming back is the reverse: arms extend, lean forward, bend your knees. Most of the power, about 60%, should come from your legs. Don't yank with your arms or round your back.",
	lowLunge:
		'Step one foot forward between your hands and lower your back knee to the floor. Sink your hips forward to stretch the front of your back hip. You can raise your arms overhead for more stretch.',
	pigeon:
		"From downward dog, bring one knee forward behind that wrist with the shin angled across your body, and stretch the other leg straight back. Lower your hips and fold forward over the front leg. This stretches your glutes and outer hip. Put a pillow under your hip if it doesn't reach the floor.",
	curls:
		"Stand tall with palms facing forward and your elbows pinned to your sides. Curl the weights up toward your shoulders, squeeze at the top, then lower slowly for 2–3 seconds. Your elbows shouldn't drift forward and your body shouldn't swing. If you have to swing, the weight is too heavy for that rep.",
	hammer:
		'These are the same as regular curls, but your palms face each other the whole time, as if holding hammers. They work the outer part of the biceps and your forearms, which makes your arms look thicker.',
	childsPose:
		'Kneel, sit back on your heels, and fold forward with your arms stretched out in front or resting by your sides. Relax completely.',
	forwardFold:
		'Sit with your legs straight out. Hinge forward from your hips, not your back, and reach toward your shins or feet. Bend your knees if you need to and keep your spine long rather than rounded.',
	supineTwist:
		'Lie on your back, pull one knee across your body toward the floor, and stretch the opposite arm out to the side. Look toward the outstretched arm.',
	butterfly:
		'Lie on your back, put the soles of your feet together, and let your knees fall open. Put pillows under your knees if your hips are tight.'
};

export const DAYS: Day[] = [
	{
		n: 1,
		title: 'Chest & Shoulders',
		short: 'Push A',
		sections: [
			{
				title: 'Workout',
				items: [
					{ id: 'd1-floor-press', name: 'Floor press', weight: '2×25s', sets: 4, target: '4 × 10–15', how: HOW.floorPress },
					{ id: 'd1-pushups', name: 'Push-ups', sets: 3, target: '3 × near failure', how: HOW.pushups },
					{
						id: 'd1-ohp',
						name: 'Seated overhead press',
						weight: '2×15s or 2×25s',
						sets: 3,
						target: '3 × 10–12',
						how: "Sit tall on a chair or the floor with dumbbells at shoulder height, palms forward, elbows slightly in front of your body. Press straight up until your arms are almost locked, then lower with control back to your shoulders. Keep your ribs down and don't arch your lower back."
					},
					{ id: 'd1-lateral', name: 'Lateral raises', weight: '2×15s', sets: 3, target: '3 × 12–15, then partials', how: HOW.lateral },
					{
						id: 'd1-flyes',
						name: 'Floor flyes',
						weight: '2×15s',
						sets: 3,
						target: '3 × 12',
						how: 'Lie down as for the floor press, with the dumbbells above your chest and palms facing each other. Keep a soft bend in your elbows and open your arms out wide in an arc until your upper arms lightly touch the floor. Then squeeze your chest to bring the weights back together, like hugging a big tree.'
					}
				]
			},
			{
				title: 'Finish – stretches',
				items: [
					{ id: 'd1-doorway-pec', name: 'Doorway pec stretch', target: '30–45 sec per side', how: HOW.doorwayPec },
					{
						id: 'd1-thread-needle',
						name: 'Thread the needle',
						target: '30–45 sec per side',
						how: 'Start on hands and knees. Slide one arm under your body along the floor and let that shoulder and the side of your head rest down. Hold 30–45 sec per side.'
					}
				]
			}
		]
	},
	{
		n: 2,
		title: 'Rowing + Mobility',
		short: 'Row + Yoga',
		sections: [
			{
				title: 'Rower intervals',
				note: '5 min easy, then 8 rounds of 1 min hard / 1 min easy, then 3 min cooldown.',
				items: [
					{ id: 'd2-row-warmup', name: 'Easy warm-up', target: '5 min', how: HOW.rower },
					{ id: 'd2-row-intervals', name: 'Intervals', sets: 8, target: '8 × (1 min hard / 1 min easy)', how: HOW.rower },
					{ id: 'd2-row-cooldown', name: 'Cooldown', target: '3 min' }
				]
			},
			{
				title: '20 min yoga',
				note: 'Hold each pose 45–60 sec, breathing slowly.',
				items: [
					{
						id: 'd2-down-dog',
						name: 'Downward dog',
						how: "From hands and knees, lift your hips up and back so your body forms an upside-down V. Press your chest toward your thighs. It's fine to keep your knees bent and your heels off the floor."
					},
					{ id: 'd2-low-lunge', name: 'Low lunge', how: HOW.lowLunge },
					{ id: 'd2-pigeon', name: 'Pigeon', how: HOW.pigeon },
					{
						id: 'd2-cobra',
						name: 'Cobra',
						how: 'Lie face down with your hands under your shoulders. Press up gently to lift your chest, keeping your hips on the floor and your shoulders down away from your ears.'
					},
					{ id: 'd2-child', name: "Child's pose", how: HOW.childsPose }
				]
			}
		]
	},
	{
		n: 3,
		title: 'Biceps & Back',
		short: 'Bi & Back',
		sections: [
			{
				title: 'Workout',
				items: [
					{
						id: 'd3-row',
						name: 'Single-arm row',
						weight: '35',
						sets: 4,
						target: '4 × 10 per side',
						how: "Put one knee and the same-side hand on a chair or couch so your back is flat, roughly parallel to the floor. Hold the dumbbell in your other hand with the arm hanging straight. Pull it toward your hip, not your chest, keeping your elbow close to your body, and squeeze your shoulder blade back at the top. Lower slowly. Don't twist your torso to heave the weight up."
					},
					{
						id: 'd3-curls',
						name: 'Standing curls',
						weight: '2×25s → 15s',
						sets: 4,
						target: '4 × 8–12, last set drop to the 15s',
						how:
							HOW.curls +
							" On the last set, as soon as you can't do another rep with the 25s, grab the 15s and keep curling until you can't."
					},
					{ id: 'd3-hammer', name: 'Hammer curls', weight: '2×15s or 25s', sets: 3, target: '3 × 12', how: HOW.hammer },
					{
						id: 'd3-concentration',
						name: 'Concentration curls',
						weight: '15 or 25',
						sets: 3,
						target: '3 × 10 per arm',
						how: 'Sit on a chair with your legs apart. Rest the back of your upper arm against the inside of your thigh, with the dumbbell hanging down. Curl it up toward your shoulder, squeeze hard for a second at the top, and lower slowly. The thigh stops you from cheating, so the biceps does all the work.'
					},
					{
						id: 'd3-rear-delt',
						name: 'Bent-over rear-delt raises',
						weight: '2×15s',
						sets: 3,
						target: '3 × 15',
						how: "Hinge forward at the hips with a flat back until your chest is at about a 45° angle or lower. Let the dumbbells hang with palms facing each other and elbows slightly bent. Raise your arms out to the sides, squeezing the backs of your shoulders, then lower slowly. Keep the movement in your shoulders. Don't pull your shoulder blades way back or use momentum. These help with posture and round out your shoulders."
					}
				]
			},
			{
				title: 'Finish – stretches',
				items: [
					{
						id: 'd3-biceps-wall',
						name: 'Biceps wall stretch',
						target: '30 sec per arm',
						how: 'Put your palm flat on a wall behind you at shoulder height, fingers pointing back, and slowly turn your body away from the wall.'
					},
					{
						id: 'd3-puppy',
						name: 'Puppy pose',
						target: '1–2 min',
						how: 'From hands and knees, walk your hands forward and lower your chest toward the floor while keeping your hips stacked over your knees. This stretches your lats and shoulders.'
					}
				]
			}
		]
	},
	{
		n: 4,
		title: 'Walk + Long Yoga Flow',
		short: 'Walk + Yoga',
		sections: [
			{
				title: 'Walk',
				items: [{ id: 'd4-walk', name: 'Brisk walk', target: '30–45 min', how: 'Go at a brisk pace where you can talk but not sing.' }]
			},
			{
				title: '25–30 min flexibility',
				note: 'Sun salutations first as a warm-up, then hold each pose about 90 sec per side.',
				items: [
					{
						id: 'd4-sun-salutation',
						name: 'Sun salutation',
						sets: 5,
						target: '× 5',
						how: 'From standing, reach your arms up, then fold forward. Step back to a plank, lower down (knees down is fine), and move into cobra, then downward dog. Step forward, fold, and rise back up to standing. Move with your breath. This is your warm-up.'
					},
					{ id: 'd4-pigeon', name: 'Pigeon', target: '90 sec per side', how: HOW.pigeon },
					{ id: 'd4-forward-fold', name: 'Seated forward fold', target: '90 sec', how: HOW.forwardFold },
					{
						id: 'd4-lizard',
						name: 'Lizard',
						target: '90 sec per side',
						how:
							'Start in a low lunge, then put both hands on the inside of your front foot and sink your hips lower. This is a deep hip opener. Lower onto your forearms if you can. Low lunge: ' +
							HOW.lowLunge
					},
					{ id: 'd4-supine-twist', name: 'Supine twist', target: '90 sec per side', how: HOW.supineTwist },
					{ id: 'd4-butterfly', name: 'Reclined butterfly', target: '90 sec', how: HOW.butterfly }
				]
			}
		]
	},
	{
		n: 5,
		title: 'Shoulders & Chest',
		short: 'Push B',
		sections: [
			{
				title: 'Workout',
				items: [
					{
						id: 'd5-arnold',
						name: 'Arnold press',
						weight: '2×15s',
						sets: 4,
						target: '4 × 10–12',
						how: 'Sit tall and start with the dumbbells in front of your shoulders, palms facing you, like the top of a curl. As you press up, rotate your palms outward so they face forward at the top. Reverse the rotation on the way down. This works the front, side, and rear of your shoulders in one move.'
					},
					{
						id: 'd5-sa-floor-press',
						name: 'Single-arm floor press',
						weight: '35',
						sets: 3,
						target: '3 × 8–10 per side',
						how:
							'The floor press with one heavier dumbbell. Your core has to work to keep you from rolling toward the weighted side. Put your free hand on your stomach or out on the floor. Floor press: ' +
							HOW.floorPress
					},
					{
						id: 'd5-wide-diamond',
						name: 'Wide → diamond push-ups',
						sets: 3,
						target: '3 rounds, each to near failure',
						how: 'Wide: put your hands about 1.5 times shoulder width apart. This shifts more of the work to your chest. Diamond: put your hands together under your chest, with thumbs and index fingers touching to form a diamond. This hits your triceps and inner chest. Go straight from wide to diamond with no rest. Doing them on your knees is fine.'
					},
					{
						id: 'd5-front-raise',
						name: 'Front raises',
						weight: '2×15s',
						sets: 3,
						target: '3 × 12',
						how: "Stand with the dumbbells in front of your thighs, palms facing your body. Raise them straight in front of you to shoulder height with a slight elbow bend, then lower slowly. Don't lean back or swing."
					},
					{
						id: 'd5-upright-row',
						name: 'Upright row / high pull',
						weight: '2×15s',
						sets: 3,
						target: '3 × 12',
						how: "Hold the dumbbells in front of your thighs. Pull them up along your body, leading with your elbows, until your elbows reach about shoulder height. They shouldn't go higher, to protect your shoulders. Lower slowly. This works your side delts and upper traps."
					}
				]
			},
			{
				title: 'Finish',
				items: [
					{
						id: 'd5-wall-angels',
						name: 'Wall angels',
						target: '× 15',
						how: 'Stand with your back, head, and butt against a wall, arms in a "goalpost" shape with elbows and the backs of your hands touching the wall. Slowly slide your arms up overhead and back down, keeping contact with the wall as much as you can. This is great for posture and shoulder mobility.'
					},
					{ id: 'd5-doorway-pec', name: 'Doorway pec stretch', target: '30–45 sec per side', how: HOW.doorwayPec }
				]
			}
		]
	},
	{
		n: 6,
		title: 'Arms Pump + Rower',
		short: 'Arms + Row',
		sections: [
			{
				title: 'Rower',
				items: [{ id: 'd6-rower', name: 'Steady row', target: '15–20 min, moderate pace', how: HOW.rower }]
			},
			{
				title: 'Arms circuit',
				note: '3 rounds, one move to the next with little rest. Rest 1–2 min between rounds. Tap a dot per round.',
				items: [
					{ id: 'd6-curls', name: 'Curls', weight: '2×15s', sets: 3, target: '× 15', how: HOW.curls },
					{ id: 'd6-pushups', name: 'Push-ups', sets: 3, target: '× max', how: HOW.pushups },
					{ id: 'd6-lateral', name: 'Lateral raises', weight: '2×15s', sets: 3, target: '× 12', how: HOW.lateral },
					{ id: 'd6-hammer', name: 'Hammer curls', weight: '2×25s', sets: 3, target: '× 10', how: HOW.hammer },
					{
						id: 'd6-pike',
						name: 'Pike push-ups',
						sets: 3,
						target: '× 8–12',
						how: 'Start in downward dog, with your hips high in an upside-down V. Bend your elbows to lower the top of your head toward the floor between your hands, then press back up. This is basically an upside-down shoulder press using your body weight. Walking your feet closer to your hands makes it harder.'
					}
				]
			},
			{
				title: 'Finish',
				items: [{ id: 'd6-stretch', name: 'Easy stretching', target: '10 min', how: 'Pick any stretches from earlier in the week.' }]
			}
		]
	},
	{
		n: 7,
		title: 'Recovery',
		short: 'Recovery',
		sections: [
			{
				title: 'Walk',
				items: [{ id: 'd7-walk', name: 'Easy walk', target: 'Any length, relaxed pace' }]
			},
			{
				title: '15–20 min gentle stretching',
				note: "Hold each 1–2 min. Breathe slowly and don't push into the stretch. Today is for letting your body recover.",
				items: [
					{ id: 'd7-child', name: "Child's pose", target: '1–2 min', how: HOW.childsPose },
					{ id: 'd7-butterfly', name: 'Reclined butterfly', target: '1–2 min', how: HOW.butterfly },
					{ id: 'd7-supine-twist', name: 'Supine twist', target: '1–2 min per side', how: HOW.supineTwist },
					{ id: 'd7-forward-fold', name: 'Seated forward fold', target: '1–2 min', how: HOW.forwardFold }
				]
			}
		]
	}
];

export const TIPS = [
	'Control the lowering part of every rep. It builds more muscle than the lifting part, and that matters a lot when your weights are fixed.',
	'Exhale as you push or lift, and inhale as you lower.',
	"Sharp or pinching pain means stop. A muscle burn is fine, but joint pain isn't. Go lighter or adjust your form.",
	'Never bounce in a stretch. Ease into it until you feel mild tension, then breathe and let it deepen over time.'
];

export const units = (ex: Exercise) => ex.sets ?? 1;
export const exercisesOf = (day: Day) => day.sections.flatMap((s) => s.items);
export const dayByN = (n: number) => DAYS[n - 1];
