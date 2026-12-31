var releaseDate = "march 26 2025, 04:00";
var possibleNextAnnouncementDate = "april 23 2026, 20:00";
var nextAnniversary = "march 27 2027, 04:00";
var alertMessages = [];
var alertTypes = [];
var timerData = [
	{
        "type": "WeekendBoss",
        "title": [
			"Battle Special The Happy Wich",
            "『キモチ戦特別編 幸福な魔女』"
        ],
        "image": [
            "imgs/kimochi/final00.png"
        ],
        "column": 0,
        "priority": 0,
        "timers": [
			{
				name: "Part 1 - Day 1",
                start: "march 11 2024, 17:00",
                end: "march 12 2024, 15:59"
			},
			{
				name: "Part 1 - Day 2",
				start: "march 12 2024, 16:00",
				end: "march 13 2024, 15:59"
			},
			{
				name: "Tally & Group Placements",
				start: "march 13 2024, 16:00",
				end: "march 13 2024, 16:59"
			},
			{
				name: "Part 2 - Day 1",
				start: "march 13 2024, 17:00",
				end: "march 14 2024, 15:59"
			},
			{
				name: "Part 2 - Day 2",
				start: "march 14 2024, 16:00",
				end: "march 15 2024, 15:59"
			},
			{
				name: "Part 2 - Day 3",
				start: "march 15 2024, 16:00",
				end: "march 16 2024, 15:59"
			}, 
            {
                "name": "Void Attribute",
                "start": "march 11 2024, 16:00",
                "end": "march 16 2024, 15:59",
                "extraPriority": 1,
				"type": "normal",
				markers:
				[{time: "march 13 2024, 17:00", title: "Part 2 - Groups", type: "battle"}]
			}
			]
    },
		{
        "type": "WeekendBoss",
        "title": [
			"【Mirrors Ranking】",
			"【ミラーズランクマッチ】"
        ],
        "image": [
            "imgs/events/mirrors00.png"
        ],
        "column": 0,
        "priority": 0,
        "timers": [
			{
				name: "Preliminaries - Day 1",
				start: "july 8 2024, 17:00",
				end: "july 9 2024, 15:59"
			},
			{
				name: "Preliminaries - Day 2",
				start: "july 9 2024, 16:00",
				end: "july 10 2024, 15:59"
			},
			{
				name: "Preliminaries - Day 3",
				start: "july 10 2024, 16:00",
				end: "july 11 2024, 15:59"
			},
			{
				name: "Preliminaries - Day 4",
				start: "july 11 2024, 16:00",
				end: "july 12 2024, 15:59"
			},
			{
				name: "Preliminaries - Day 5",
				start: "july 12 2024, 16:00",
				end: "july 13 2024, 15:59"
			},
			{
				name: "Finals",
				start: "july 13 2024, 17:00",
				end: "july 14 2024, 20:59"
			},
            {
                "name": "Main Event",
                "start": "july 8 2024, 17:00",
                "end": "july 14 2024, 20:59",
                //"extraPriority": 1,
				"type": "normal",
				markers:
				[{time: "sep 17 2023, 17:00", title: "Finals", type: "battle"}]
			}
			]
    },
        	{
        "type": "Event",
        "title": [
            "Magia Day 2026 -1.5th Anniversary-",
			"『Magia Day 2026 -1.5th Anniversary-』"
        ],
        "image": [
			"imgs/exedra/events00/magia-day.png"
        ],
        "column": 0,
        "priority": 6,
        "timers": [
            {
				name: "https://madoka-exedra.com/magiaday2026",
               "start": "sept 27 2026, 17:00",
                "end": "sept 27 2026, 19:00",
			},
        ]
    },
	{
        "type": "Event",
        "title": [
            "Login Bonus & Gifts",
			"『ログインボーナス』"
        ],
        "image": [
			"imgs/exedra/login/login.png"
        ],
        "column": 0,
        "priority": 7,
        "timers": [
            {
				name: "Magica Stone Gift x6000 claim",
                "start": "jan 1 2027, 00:00",
                "end": "jan 8 2027, 11:59",
			},
            {
				name: "Magica Stone Gift x3000 claim",
                "start": "jan 1 2027, 00:00",
                "end": "jan 31 2027, 11:59",
			},
            {
				name: "New Year Greeting fest 2027 Login Bonus",
                "start": "jan 1 2027, 12:00",
                "end": "jan 8 2027, 11:59"
			},
            {
				name: "New Year Login Bonus Part 2",
                "start": "jan 8 2027, 12:00",
                "end": "jan 31 2027, 11:59"
			},
            {
				name: "Sorana Magica Ch 3 Release",
                "start": "dec 15 2026, 12:00",
                "end": "jan 15 2027, 11:59",
			},
            {
                name: "Magia Scratch! Login Claim",
                "start": "December 9 2026, 12:00",
                "end": "Jan 1 2027, 23:59",
            },
            {
				name: "Season of Thanks 1 Login Bonus",
                "start": "nov 30 2026, 12:00",
                "end": "jan 4 2027, 11:59",
			},
            {
				name: "Season of Thanks 2 Login Bonus",
                "start": "dec 9 2026, 12:00",
                "end": "jan 4 2027, 11:59",
			},
            {
				name: "Season of Thanks Gift 1 - 3k Stones",
                "start": "nov 27 2026, 22:30",
                "end": "jan 4 2027, 11:59",
			},
            {
				name: "Season of Thanks Gift 2 - Trading Medal",
                "start": "nov 30 2026, 12:00",
                "end": "jan 4 2027, 11:59",
			},
            {
				name: "Walpurgisnacht Rising feat. 5★ Limited Madoka",
                "start": "aug 28 2026, 22:00",
                "end": "oct 29 2026, 23:59",
			},
            {
				name: "Halloween Campaign 3,000 Gems Claim",
                "start": "oct 30 2026, 12:00",
                "end": "nov 30 2026, 11:59",
			},
        ]
    },
        	{
        "type": "Event",
        "title": [
            "Limited Time Daily Missions",
			"『限定デイリーミッション』"
        ],
        "image": [
			"imgs/exedra/other/limited-day.png"
        ],
        "column": 0,
        "priority": 5,
        "timers": [
            {
				name: "Summer Splash Daily Missions",
               "start": "may 29 2026, 12:00",
                "end": "june 30 2026, 11:59",
			},
        ]
    },
    	{
        "type": "Event",
        "title": [
			"Exedraw!",
			"『エクセドラ』"
        ],
        "image": [
            "imgs/exedra/events00/lotto.png"
        ],
        "column": 0,
        "priority": 0,
        "timers": [
            {
				name: "Ticket Acquisition",
                "start": "dec 24 2026, 12:00",
                "end": "jan 14 2027, 11:59"
			},
            {
				name: "Draw Period",
                "start": "jan 14 2027, 12:00",
                "end": "jan 15 2027, 11:59"
			},
            {
				name: "Live Stream",
                "start": "oct 15 2026, 20:00",
                "end": "oct 15 2026, 22:00",
			},
            {
				name: "Prize Claim Period",
                "start": "jan 15 2027, 12:00",
                "end": "jan 21 2027, 11:59"
			},
            {
				name: "Special Login Bonus",
                "start": "jan 15 2027, 12:00",
                "end": "jan 28 2027, 11:59"
			},
            {
				name: "Trader",
                "start": "July 31 2026, 12:00",
                "end": "sept 09 2026, 11:59"
			},
            {
				name: "Special Login Bonus",
                "start": "april 24 2026, 5:00",
                "end": "may 1 2026, 11:59"
			},
        ]
    },
    	{
        "type": "Event",
        "title": [
            "Limited Time Missions and Events",
			"『限定ミッション』"
        ],
        "image": [
			"imgs/exedra/other/missions.png"
        ],
        "column": 0,
        "priority": 5,
        "timers": [
            {
				name: "Half QP",
                "start": "nov 20 2026, 5:00",
                "end": "dec 18 2026, 11:59",
			},
            {
				name: "Main Quest Clear Support Buffs (Standard)",
                "start": "aug 28 2026, 22:00",
                "end": "sept 27 2026, 11:59",
			},
            {
				name: "Exedra Quest Clear Missions",
                "start": "July 31 2026, 12:00",
                "end": "oct 31 2026, 11:59",
			},
            {
				name: "Main Quest Clear Missions (No Offcial End Date)",
                "start": "aug 28 2026, 22:00",
                "end": "oct 04 2026, 11:59",
			},
            {
				name: "Invite-a-Friend",
                "start": "aug 28 2026, 22:00",
                "end": "nov 30 2026, 11:59",
			},
        ]
    },
    	{
        "type": "Event",
        "title": [
            "Bingo & Magia Scratch",
			"『ビンゴ&まどドラスクラッチ』"
        ],
        "image": [
			"imgs/exedra/other/bingo.png"
        ],
        "column": 0,
        "priority": 6,
        "timers": [
            {
                name: "Magia Scratch! New Years 🎉",
                "start": "jan 1 2027, 00:00",
                "end": "jan 31 2027, 11:59",
            },
            {
                name: "Magia Scratch! New Years 🎉 Part 2",
                "start": "jan 8 2027, 12:00",
                "end": "jan 31 2027, 11:59"
            },
            {
                name: "Magia Scratch!",
                "start": "December 9 2026, 12:00",
                "end": "Jan 1 2027, 23:59",
            },
            {
				name: "Sorana Magica Ch 3 Bingo",
                "start": "dec 15 2026, 12:00",
                "end": "jan 15 2027, 11:59",
			},
            {
                name: "Forest Showcase Bingo",
                "start": "December 4 2026, 12:00",
                "end": "Jan 4 2027, 11:59",
            },
        	{
				name: "Kazumi Magica Bingo",
                "start": "nov 30 2026, 12:00",
                "end": "jan 1 2027, 23:59",
			},
        	{
				name: "Season of Thanks Bingo 1",
                "start": "nov 30 2026, 12:00",
                "end": "jan 4 2027, 11:59",
			},
        	{
				name: "Season of Thanks Bingo 2",
                "start": "dec 9 2026, 12:00",
                "end": "jan 4 2027, 11:59",
			},
        	{
				name: "Sorana Magica Bingo 1",
                "start": "nov 13 2026, 12:00",
                "end": "dec 18 2026, 11:59",
			},
        	{
				name: "Sorana Magica Bingo 2",
                "start": "nov 20 2026, 12:00",
                "end": "dec 18 2026, 11:59",
			},
        ]
    },
    	{
        "type": "Event",
        "title": [
            "Mini Events",
			"『ミニイベント』"
        ],
        "image": [
			"imgs/exedra/other/mini-events.png"
        ],
        "column": 0,
        "priority": 6,
        "timers": [
        	{
				name: "1.5th Anniversary Bingo Pt. 1",
                "start": "sept 27 2025, 21:00",
                "end": "oct 31 2025, 11:59",
			},
        ]
    },
	{
        "type": "Event",
        "title": [
			"【Event】Score Attack and Tower Events",
			"『スコアアタック&タワーミッション』"
        ],
        "image": [
            "imgs/exedra/other/score-attack.png"
        ],
        "column": 0,
        "priority": 3,
        "timers": [
             {
				name: "Tower | Mirror Layers 126-130",
				start: "dec 21 2026, 12:00",
				end: "jan 19 2027, 11:59",
			},
			{
				"name": "Score Attack【VS Rose Garden Witch 🎅🏻】",
                "start": "dec 9 2026, 12:00",
                "end": "dec 23 2026, 11:59",
			},
			{
				"name": "Score Attack【VS Chelation Land Ferris Wheel】",
                "start": "dec 5 2026, 12:00",
                "end": "jan 8 2027, 11:59",
			},
			{
				"name": "Score Attack【VS Ai Chan】",
                "start": "nov 5 2026, 12:00",
                "end": "dec 5 2026, 11:59",
			},
			{
				"name": "Score Attack【VS Anomalia】",
                "start": "Oct 16 2026, 12:00",
                "end": "oct 30 2026, 11:59",
			},
			{
				"name": "Score Attack【VS Box Witch】",
                "start": "sep 28 2026, 21:00",
                "end": "nov 5 2026, 11:59",
			},
			{
				"name": "Score Attack【VS Bunny Eared Witch】",
                "start": "Sept 10 2026, 12:00",
                "end": "sept 30 2026, 11:59"
			},
            {
				"name": "Score Attack【VS Rubber Witch】",
                "start": "july 15 2026, 12:00",
                "end": "July 31 2026, 11:59",
			},
            {
				"name": "Magical Girl Towers",
                "start": "sept 18 2026, 12:00",
                "end": "sept 30 2026, 11:59",
			},
        ]
    },
    	{
        "type": "Event",
        "title": [
			"【Live Stream】Magia Exedra -1.5th Anniversary- Part 2",
			"【エクセドラ通信 まどドラ1.5th Anniversary 第2弾生放送】"
        ],
        "image": [
            "imgs/exedra/events00/live-stream.png"
        ],
        "column": 0,
        "priority": 9,
        "timers": [
			{
				"name": "https://www.youtube.com/watch?v=mtj3BPoH5r0",
                "start": "oct 15 2026, 20:00",
                "end": "oct 15 2026, 22:00",
			},
        ]
    },
    {
        "type": "Event",
        "title": [
			"【Story Event】Medetagahara New Year Games of Life & Death",
			"『めでたがはらで初詣 ～正月遊びは命がけ!?～』"
        ],
        "image": [
            "imgs/exedra/story/ny-gay.png"
        ],
        "column": 0,
        "priority": 3,
        "timers": [
			{
				"name": "Event and Medal Missions",
                "start": "jan 1 2027, 00:00",
                "end": "jan 31 2027, 11:59",
			},
        ]
        },
    {
        "type": "Event",
        "title": [
			"【Story Event】Wishes on the Wind",
			"『想いを乗せる凧 ～願わくば安寧を～』"
        ],
        "image": [
            "imgs/exedra/story/ny-iro.png"
        ],
        "column": 0,
        "priority": 3,
        "timers": [
			{
				"name": "Event and Medal Missions",
                "start": "jan 1 2027, 00:00",
                "end": "jan 31 2027, 11:59",
			},
        ]
        },
    {
        "type": "Event",
        "title": [
			"【Story Event】Troubleshooter Secret to Hide",
			"『トラブルシューターは秘密を隠したい』"
        ],
        "image": [
            "imgs/exedra/story/akira.png"
        ],
        "column": 0,
        "priority": 3,
        "timers": [
			{
				"name": "Event and Medal Missions",
                "start": "jan 1 2027, 00:00",
                "end": "jan 31 2027, 11:59",
			},
        ]
        },
    {
        "type": "Event",
        "title": [
			"【Story Event】Our Little Trip To Mars",
			"『ボクとあの子の火星ぶらり旅』"
        ],
        "image": [
            "imgs/exedra/story/mars.png"
        ],
        "column": 0,
        "priority": 3,
        "timers": [
			{
				"name": "Event and Medal Missions",
                "start": "dec 18 2026, 12:00",
                "end": "jan 4 2027, 11:59",
			},
        ]
        },
    {
        "type": "Event",
        "title": [
			"【Story Event】Christmas Market Mayhem",
			"『クリスマスマーケットは はちゃめちゃ大荒れ大騒ぎ！』"
        ],
        "image": [
            "imgs/exedra/story/xmass-story03.png"
        ],
        "column": 0,
        "priority": 3,
        "timers": [
			{
				"name": "Event and Medal Missions",
                "start": "dec 9 2026, 12:00",
                "end": "jan 4 2027, 11:59",
			},
			{
				"name": "Score Attack【VS Rose Garden Witch 🎅🏻】",
                "start": "dec 9 2026, 12:00",
                "end": "dec 23 2026, 11:59",
			},
        ]
        },
    {
        "type": "Event",
        "title": [
			"【Story Event】Fairy Christmas 🧚‍♀️",
			"『フェアリー・クリスマス 🧚‍♀️』"
        ],
        "image": [
            "imgs/exedra/story/fairy-x.png"
        ],
        "column": 0,
        "priority": 3,
        "timers": [
			{
				"name": "Event and Medal Missions",
                "start": "nov 30 2026, 12:00",
                "end": "jan 4 2027, 11:59",
			},
        ]
        },
    {
        "type": "Event",
        "title": [
			"【Story Event】Kazumi☆Magica The Innocent Malice",
			"『 魔法少女かずみ☆マギカ』"
        ],
        "image": [
            "imgs/exedra/story/kazumi01.png"
        ],
        "column": 0,
        "priority": 3,
        "timers": [
			{
				"name": "Part 1 Event and Medal Missions",
                "start": "nov 30 2026, 12:00",
                "end": "dec 31 2026, 23:59",
			},
			{
				"name": "Part 2 Event and Medal Missions",
                "start": "nov 6 2026, 12:00",
                "end": "nov 30 2026, 11:59",
			},
        ]
        },
    {
        "type": "Event",
        "title": [
			"【Redux Story Event】Forever Halloween",
			"『パラレルスハロウィンナイトは永遠に前編』"
        ],
        "image": [
            "imgs/exedra/story/forever-halloween.png"
        ],
        "column": 0,
        "priority": 3,
        "timers": [
			{
				"name": "Part 1 Event & Medal Missions",
                "start": "oct 16 2026, 12:00",
                "end": "nov 13 2026, 11:59",
			},
			{
				"name": "Part 2 Event & Medal Missions",
                "start": "oct 25 2026, 12:00",
                "end": "nov 13 2026, 11:59",
			},
        ]
        },
    {
        "type": "Event",
        "title": [
			"【Story Event】Redux Story Event",
			"『叛逆の物語』"
        ],
        "image": [
            "imgs/exedra/story/rebel-redux.png"
        ],
        "column": 0,
        "priority": 1,
        "timers": [
			{
				"name": "All Redux Stories",
                "start": "aug 13 2026, 22:00",
                "end": "sept 30 2026, 11:59"
			},
			{
				"name": "Part 2",
                "start": "april 30 2026, 12:00",
                "end": "may 20 2026, 11:59",
			},
        ]
        },
       	{
        "type": "Event",
        "title": [
			"【Story Event】Iroha's Birthday 2026: A Summer School Special",
			"『「環いろは」のお誕生日』"
        ],
        "image": [
            "imgs/exedra/story/iroha-birth.png"
        ],
        "column": 0,
        "priority": 2,
        "timers": [
			{
				"name": "",
                "start": "aug 22 2026, 00:00",
                "end": "aug 29 2026, 23:59",
			},
        ]
    },
       	{
        "type": "Event",
        "title": [
			"【Story Event】Magia Et Cetera: 100 Episodes Celebration✨",
			"『マギア☆エトセトラ100話到達記念』"
        ],
        "image": [
            "imgs/exedra/story/papa100.png"
        ],
        "column": 0,
        "priority": 2,
        "timers": [
			{
				"name": "",
                "start": "aug 18 2026, 12:00",
                "end": "aug 31 2026, 11:59",
			},
        ]
    },
       	{
        "type": "Event",
        "title": [
			"【Story Event】Sweet Dreams and Shifting Realities",
			"『虚映が見せる夢 定まらない現実を添えて』"
        ],
        "image": [
            "imgs/exedra/story/sweet-dreams.png"
        ],
        "column": 0,
        "priority": 3,
        "timers": [
			{
				"name": "Event and Medal Missions",
                "start": "aug 28 2026, 22:00",
                "end": "nov 30 2026, 11:59",
			}
        ]
    },
       	{
        "type": "Event",
        "title": [
			"【Story Event】Hollow Utopia",
			"『虚ろなユートピア』"
        ],
        "image": [
            "imgs/exedra/story/hollow.png"
        ],
        "column": 0,
        "priority": 3,
        "timers": [
			{
				"name": "Event and Medal Missions",
                "start": "aug 28 2026, 22:00",
                "end": "sept 30 2026, 11:59",
			}
        ]
    },
    	{
        "type": "Event",
        "title": [
            "【Campaign】1st Anniversary Campaign!",
			"『1st Anniversary記念キャンペーン』"
        ],
        "image": [
			"imgs/exedra/events00/first.png"
        ],
        "column": 0,
        "priority": 1,
        "timers": [
            // {
			// 	name: "Rebellion Release Celebration",
            //     "start": "march 27 2026, 22:00",
            //     "end": "april 22 2026, 11:59"
			// },
            {
				name: "After Party Missions",
                "start": "April 24 2026, 12:00",
                "end": "May 20 2026, 11:59"
			},
            {
				name: "The Lighthouse Main Story Prologue",
                "start": "march 27 2026, 22:00",
                "end": "april 1 2026, 12:00"
			},
            {
				name: "Buffs Applied to Main Quest",
                "start": "march 27 2026, 22:00",
                "end": "april 30 2026, 11:59"
			},
			{
				name: "Upgrade Quest Fest Half QP",
                "start": "April 1 2026, 5:00",
                "end": "april 14 2026, 11:59",
			},
            {
				name: "Invite-a-Friend",
                "start": "march 27 2026, 22:00",
                "end": "april 30 2026, 11:59",
			},
            {
				name: "Welcome Back Campaign",
                "start": "march 27 2026, 22:00",
                "end": "april 30 2026, 11:59",
			},
            {
				name: "1st Anniversary Portrait Gift",
                "start": "march 27 2026, 22:00",
                "end": "april 30 2026, 11:59"
			},
        	{
				name: "1st Anniversary Missions Part 1",
                "start": "march 27 2026, 22:00",
                "end": "april 14 2026, 11:59",
			},
        	{
				name: "1st Anniversary Missions Part 2",
                "start": "april 14 2026, 12:00",
                "end": "april 30 2026, 11:59",
			},
            {
				name: "Magia Exedraw Draw Period",
                "start": "april 22 2026, 5:00",
                "end": "april 24 2026, 11:59"
			},
        ]
    },
	{
		type: "Other",
		title: [
		"Exedra Crisis",
		"『エクセドラクライシス』"
		],
		image: [
            "imgs/exedra/other/ex-crisis.png"
        ],
		column: 2,
		priority: 0,
		timers: [
			{
				name: "Needle Witch",
				start: "dec 1 2026, 12:00",
				end: "dec 8 2026, 23:59",
			},
			{
				name: "Ranking Results Viewability",
                "start": "dec 9 2026, 00:00",
                "end": "dec 11 2026, 4:59",
			},
			{
				name: "Trader",
                "start": "dec 1 2026, 12:00",
                "end": "dec 20 2026, 11:59",
			},
		]
	            },
            	{
		type: "Other",
		title: [
		"Link Raid",
		"『リンクレイド』"
		],
		image: [
            "imgs/exedra/other/link-raid.png"
        ],
		column: 2,
		priority: 0,
		timers: [
            {
				name: "Chairperson Witch 🎍",
                start: "dec 31 2027, 12:00",
                end: "jan 14 2027, 11:59",
			},
            {
				name: "Rose Garden Witch🎅🏻",
                "start": "dec 22 2026, 12:00",
                "end": "dec 26 2026, 11:59",
			},
            {
				name: "Box Witch 🎅🏻",
                start: "dec 18 2026, 12:00",
                end: "dec 22 2026, 11:59",
			},
            {
				name: "Dessert Witch 🎃",
				start: "oct 22 2026, 12:00",
				end: "nov 5 2026, 11:59",
			},
            {
				name: "Darkness Witch",
				start: "oct 8 2026, 12:00",
				end: "oct 22 2026, 11:59",
			},
            {
				name: "Birdcage Witch",
				start: "aug 29 2026, 12:00",
				end: "sept 10 2026, 11:59",
			},
            {
				name: "Uwasa of the Commoner's Horse 🎅🏻",
                "start": "dec 26 2026, 12:00",
                "end": "dec 31 2026, 11:59",
			},
            {
				name: "Sandbox Witch",
                "start": "sept 10 2026, 12:00",
                "end": "sept 24 2026, 11:59",
			},
            {
				name: "Kumanoko no Yume",
				start: "dec 03 2026, 12:00",
				end: "dec 18 2026, 11:59",
			},
            {
				name: "Walpurgisnacht Descends",
				start: "April 24 2026, 12:00",
				end: "may 07 2026, 11:59",
			},
            {
				name: "Ai Chan",
				start: "July 16 2026, 12:00",
				end: "July 31 2026, 11:59",
			},
			{
				name: "Chelation Land Ferris Wheel",
				start: "nov 19 2026, 12:00",
				end: "dec 3 2026, 11:59",
			},
            {
				name: "Spindle Witch",
				start: "may 07 2026, 12:00",
				end: "may 21 2026, 11:59",
			},
            {
				"name": "Link Raid: Great Hunt! Part 1",
                start: "dec 18 2026, 12:00",
                end: "dec 22 2026, 11:59",
			},
            {
				"name": "Link Raid: Great Hunt! Part 2",
                "start": "dec 22 2026, 12:00",
                "end": "dec 26 2026, 11:59",
			},
            {
				"name": "Link Raid: Great Hunt! Part 3",
                "start": "dec 26 2026, 12:00",
                "end": "dec 31 2026, 11:59",
			},
            {
				name: "Link Raid: Great Hunt! Reward Claim (All)",
                start: "dec 23 2026, 12:00",
                end: "jan 7 2027, 11:59",
			},
			{
				name: "Gold & Silver Medal Shop - January",
                "start": "jan 1 2027, 5:00",
                "end": "feb 1 2027, 4:59",
			},
		]
	},
	{
		type: "Other",
		title: [
		"Player Match",
		"『プレイヤーマッチ』"
		],
		image: [
            "imgs/exedra/other/player-match.png"
        ],
		column: 2,
		priority: 0,
		timers: [
			{
				name: "Season 46",
				start: "dec 21 2026, 12:00",
				end: "jan 03 2027, 23:59",
			},
			{
				name: "Season 44",
				start: "nov 23 2026, 12:00",
				end: "dec 6 2026, 23:59",
			},
			{
				name: "Match Medal Shop - January",
                "start": "jan 1 2027, 5:00",
                "end": "feb 1 2027, 4:59",
			},
		]
	},
	{
        "type": "Shops",
        "title": [
            "Celebration & Bonus Packs",
			"開幕記念パック"
        ],
        "image": [
            "shop"
        ],
        "column": 2,
        "priority": 100,
        "timers": [
			{
				name: "Lucky Bags! 🎊 ",
                "start": "jan 1 2027, 00:00",
                "end": "jan 12 2027, 11:59",
			},
			{
				name: "New Year Packs - Homura & Iroha",
                "start": "jan 1 2027, 00:00",
                "end": "jan 31 2027, 11:59",
			},
			{
				name: "Celebration Packs - Akina",
                "start": "dec 18 2026, 12:00",
                "end": "jan 4 2027, 11:59",
			},
			{
				name: "Christmas Pack - Kaede & Rena",
                "start": "dec 9 2026, 12:00",
                "end": "jan 4 2027, 11:59",
			},
			{
				name: "Christmas Pack - Nagisa",
                "start": "nov 30 2026, 12:00",
                "end": "jan 4 2027, 11:59",
			},
			{
				name: "Value Pack",
                "start": "nov 30 2026, 12:00",
                "end": "jan 4 2027, 11:59",
			},
			{
				name: "Premium Bonus Sale",
                "start": "nov 30 2026, 12:00",
                "end": "jan 31 2027, 11:59",
			},
        ]
    },
	{
		type: "Other",
		title: [
		"Event Quests Trader Shops",
		"「イベントクエスト 通貨ショップ」"
		],
		image: [
            "imgs/quest-shop.png"
        ],
		column: 2,
		priority: 5,
		timers: [

            {
				name: "Troubleshooter Secret to Hide",
                "start": "jan 1 2027, 00:00",
                "end": "feb 1 2027, 11:59",
			},
            {
				name: "Medetagahara New Year",
                "start": "jan 1 2027, 00:00",
                "end": "feb 1 2027, 11:59",
			},
            {
				name: "The Innocent Malice Pt I",
                "start": "nov 30 2026, 12:00",
                "end": "jan 1 2027, 23:59",
			},
            {
				name: "Fairy Christmas 🧚‍♀️",
                "start": "nov 30 2026, 12:00",
                "end": "jan 5 2027, 11:59",
			},
            {
				name: "Christmas Market Mayhem",
                "start": "dec 9 2026, 12:00",
                "end": "jan 5 2027, 11:59",
			},
            {
				name: "Our Little Trip To Mars",
                "start": "dec 18 2026, 12:00",
                "end": "jan 5 2027, 11:59",
			},
        	{
				name: "Main Quest Clear Missions 5★ Medal",
                "start": "aug 28 2026, 22:00",
                "end": "oct 04 2026, 11:59",
			},
            {
                name: "Magia Scratch! Trader",
                "start": "December 9 2026, 12:00",
                "end": "Jan 2 2027, 23:59",
            },
            {
				name: "Permanent Shop Resets - Decemeber",
                "start": "dec 1 2026, 5:00",
                "end": "jan 1 2027, 4:59",
			},
            {
				name: "Permanent Shop Resets - September",
                "start": "sept 1 2026, 5:00",
                "end": "oct 1 2026, 4:59",
			},

		]
	},
	{
		type: "Other",
		title: [
		"Fate Weave Trader Medals",
		"「ガチャコインのショップ」"
		],
		image: [
            "imgs/exedra/other/coin-shop.png"
        ],
		column: 2,
		priority: 3,
		timers: [
			{
				name: "[Limiti Esterni] Kazumi ",
                "start": "nov 30 2026, 12:00",
                "end": "jan 2 2027, 23:59",
			},
            {
                name: "[Helpers on Parade] Nagisa Momoe",
             "start": "nov 30 2026, 12:00",
             "end": "jan 5 2027, 11:59",
            },
			{
                name: "Christmas Kaede & Rena",
                "start": "dec 9 2026, 12:00",
                "end": "jan 5 2027, 11:59",
			},
			{
                name: "Akina Abiora Azunika",
                "start": "dec 18 2026, 12:00",
                "end": "jan 5 2027, 11:59",
			},
			{
                name: "2025 Christmas Kioku",
                "start": "dec 18 2026, 12:00",
                "end": "jan 5 2027, 11:59",
			},
			{
                name: "Darc (Final)",
                "start": "dec 29 2026, 21:30",
                "end": "feb 1 2027, 11:59",
			},
			{
                name: "New Years Iroha and Homura",
                "start": "jan 1 2027, 00:00",
                "end": "feb 1 2027, 11:59",
			},
			{
                name: "[Machine-Gun Fist] Akira",
                "start": "jan 1 2027, 00:00",
                "end": "feb 1 2027, 11:59",
			},
		]
	},
	{
		type: "Other",
		title: [
		"Limited Time Style Ticket Trader",
		"「スタイルチケットイベント」"
		],
		image: [
            "imgs/exedra/other/style-ticket.png"
        ],
		column: 2,
		priority: 3,
		timers: [	
            {
				name: "Magia Day Sayaka & Mami",
                "start": "July 31 2026, 12:00",
                "end": "sept 30 2026, 11:59",
			},
            {
				name: "Homura School Uniform",
                "start": "aug 13 2026, 22:00",
                "end": "oct 01 2026, 11:59",
			},
            {
				name: "Homura School Uniform II",
                "start": "aug 29 2026, 22:00",
                "end": "oct 30 2026, 11:59",
			},
            {
				name: "Homura Rebellion Uniform",
                "start": "feb 06 2026, 12:00",
                "end": "mar 1 2026, 11:59"
			},
		]
	},
	{
        type: "Maintenance",
        title: [
            "Maintenance",
			"【メンテナンス】"
        ],
		"image": [
			"imgs/exedra/other/maintenance.png"
		],
        column: 0,
        priority: 100,
        timers: [
            {
                name: "Maintenance",
				start: "dec 10 2026, 14:00",
				end: "dec 10 2026, 15:59"
				// extraPriority: 100
            }
        ]
    },
    		{
        "type": "Gacha",
        "title": [
			"【New Limited】Homura Akemi (Kimono)",
            "『新限定★5 暁美ほむら(晴着)』"
        ],
        "image": [
            "imgs/exedra/fate/ny-homu.png",
        ],
        "column": 1,
        "priority": 21,
        "timers": [
            {
                name: "First 10 Pulls Free!🪄",
                "start": "jan 1 2027, 00:00",
                "end": "jan 31 2027, 11:59",
            },
        ]
    },
    		{
        "type": "Gacha",
        "title": [
			"【New Limited】Iroha Tamaki (Shrine Maiden)",
            "『新限定★5 環いろは(巫女)』"
        ],
        "image": [
            "imgs/exedra/fate/ny-iro.png",
        ],
        "column": 1,
        "priority": 21,
        "timers": [
            {
                name: "First 10 Pulls Free!🪄",
                "start": "jan 1 2027, 00:00",
                "end": "jan 31 2027, 11:59",
            },
        ]
    },
		{
        "type": "Gacha",
        "title": [
			"【FREE】One Per Day Free 10-Draw Fate Weave",
            "『1日1回無料ガチャ』"
        ],
        "image": [
            "imgs/exedra/feat/free.png",
        ],
        "column": 1,
        "priority": 25,
        "timers": [
            {
                name: "Up to 100 Draws",
                "start": "jan 1 2027, 00:00",
                "end": "jan 31 2027, 11:59",
                 extraPriority: 100
            },
        ]
    },
	{
        "type": "Gacha",
        "title": [
			"Up to 100 Draws! One Per Day Free 10-Draw Fate Weave",
            "『最大150連！1日1回無料10連ガチャ』"
        ],
        "image": [
            "imgs/exedra/fate/ten-free.png",
        ],
        "column": 1,
        "priority": 0,
        "timers": [
            {
                name: " Exclusive 5★ Christmas Kioku Included",
                "start": "nov 30 2026, 12:00",
                "end": "jan 4 2027, 11:59",
                extraPriority: 1000
            }
        ]
    },
        {
        "type": "Gacha",
        "title": [
			"【Free】One More Fate Weave",
            "『「ワンモアガチャ」】"
        ],
        "image": [
            "imgs/exedra/fate/free-more.png",
        ],
        "column": 1,
        "priority": 9,
        "timers": [
            {
                name: "10 free draws or more daily",
                "start": "dec 18 2026, 12:00",
                "end": "jan 15 2027, 11:59",
            },
        ]
     },
    {
        "type": "Gacha",
        "title": [
			"【New Unlimited】[Machine-Gun Fist] Akira Shinobu is here!!!👊",
            "『【★5キオク】[巨拳連弾]志伸あきら』"
        ],
        "image": [
            "imgs/exedra/fate/akira.png",
        ],
        "column": 1,
        "priority": 10,
        "timers": [
            {
                name: "10 Free Draw - 24 Hours Only!",
                "start": "dec 31 2026, 00:00",
                "end": "jan 1 2027, 23:59",
            },
            {
                name: "Free and Step-Up",
                "start": "dec 31 2026, 00:00",
                "end": "jan 31 2027, 23:59",
            },
        ]
     },
        {
        "type": "Gacha",
        "title": [
			"【Exclusive New】Akina Abiora Azunika",
            "『【新★5キオク】アキナ・アビオラ・アジューニカ』"
        ],
        "image": [
            "imgs/exedra/fate/akina.png",
        ],
        "column": 1,
        "priority": 10,
        "timers": [
            {
                name: "First 30 draws free🎉",
                "start": "dec 18 2026, 12:00",
                "end": "jan 4 2027, 11:59",
            },
        ]
     },
        {
        "type": "Gacha",
        "title": [
			"【Exclusive New】Christmas Kaede & Rena",
            "『【新★5キオク】かえで(クリスマス)レナ(クリスマス』"
        ],
        "image": [
            "imgs/exedra/fate/rikaede-xm.png",
        ],
        "column": 1,
        "priority": 2,
        "timers": [
            {
                name: "First 20 draws free🎉",
                "start": "dec 9 2026, 12:00",
                "end": "jan 4 2027, 11:59",
            },
        ]
     },
        {
        "type": "Gacha",
        "title": [
			"【Exclusive New】[Helpers on Parade] Nagisa Momoe",
            "『【新★5キオク】百江なぎさ(クリスマス)』"
        ],
        "image": [
            "imgs/exedra/fate/nagisa-x.png",
        ],
        "column": 1,
        "priority": 10,
        "timers": [
            {
                name: "Forest Buffer",
                "start": "nov 30 2026, 12:00",
                "end": "jan 4 2027, 11:59",
            },
        ]
     },
    {
        "type": "Gacha",
        "title": [
			"【New Unlimited】[Limiti Esterni] Kazumi",
            "『【新★5キオク】美樹さやか(アノマリア)♬』"
        ],
        "image": [
            "imgs/exedra/fate/kazumi.png",
        ],
        "column": 1,
        "priority": 10,
        "timers": [
            {
                name: "Includes Key Weave",
                "start": "nov 30 2026, 12:00",
                "end": "jan 1 2027, 23:59",
            },
        ]
     },
    {
        "type": "Gacha",
        "title": [
			"2025 Christmas Kioku Showcase Fate Weave",
            "『2025クリスマスキオクフィーチャーガチャ⛄️』"
        ],
        "image": [
            "imgs/exedra/fate/xmass25.png",
        ],
        "column": 1,
        "priority": 10,
        "timers": [
            {
                name: "First 30 draws are free",
                "start": "dec 18 2026, 12:00",
                "end": "jan 4 2027, 11:59",
            },
        ]
     },
    {
        "type": "Gacha",
        "title": [
			"【Free Gift】Christmas Kaede Akino & Rena Minami",
            "『秋野かえで(クリスマス)＆水波レナ(クリスマス)』"
        ],
        "image": [
            "imgs/exedra/fate/gift.png",
        ],
        "column": 1,
        "priority": 10,
        "timers": [
            {
                name: "Early Access 🎁",
                "start": "nov 30 2026, 12:00",
                "end": "jan 4 2027, 11:59",
            },
                        {
                name: "Missions 🎁",
                "start": "dec 9 2026, 12:00",
                "end": "jan 4 2027, 11:59",
            },
        ]
     },
            	{
        "type": "Gacha",
        "title": [
			"【Free Daily】Free 10-draws up to 100 draws ",
            "『最大100連まで毎日10連ガチャ無料』"
        ],
        "image": [
            "imgs/exedra/fate/ten-free0826.png",
        ],
        "column": 1,
        "priority": 10,
        "timers": [
            {
                name: "Featuring Ultimate Madoka & Devil Homura ",
                "start": "aug 13 2026, 22:00",
                "end": "sept 30 2026, 11:59"
            },
        ]
    },
      	{
        "type": "Gacha",
        "title": [
			"1.5th Anniversary Exclusive Reruns",
            "『1.5th記念・限定キオク復刻』"
        ],
        "image": [
            "imgs/exedra/fate/ex-rerun.png",
        ],
        "column": 1,
        "priority": 2,
        "timers": [
            {
                name: "Exclusive Kioku Redux Wishlist",
                "start": "oct 10 2026, 12:00",
                "end": "oct 31 2026, 11:59",
            },
            {
                name: "[Marigold Dadaism] Alina Grey",
                "start": "oct 25 2026, 12:00",
                "end": "nov 2 2026, 11:59",
            },
        ]
    },
       	{
        "type": "Gacha",
        "title": [
			"Special Fate Weaves and Reruns",
            "『 スペシャルなガチャ』"
        ],
        "image": [
            "imgs/exedra/other/special-fate.png",
        ],
        "column": 1,
        "priority": 2,
        "timers": [
            {
                name: "Darc (Final)",
                "start": "dec 29 2026, 21:30",
                "end": "Jan 31 2027, 11:59",
            },
            {
                name: "Week 3 Winter Sayaka x Kyoko",
                "start": "april 10 2026, 12:00",
                "end": "april 17 2026, 11:59",
            },
            {
                name: "Week 4 Winter Ren x Rika",
                "start": "april 17 2026, 12:00",
                "end": "april 24 2026, 11:59",
            },
        ]
    },
	// {
    //     "type": "Gacha",
    //     "title": [
	// 		"Daily 10-Pull from a Choose 4★ Unlimited Magical Girl",
    //         "『毎日1回10連ガチャ無料』"
    //     ],
    //     "image": [
    //         "imgs/events/winter01.png",
    //     ],
    //     "column": 1,
    //     "priority": 14,
    //     "timers": [
    //         {
    //             name: "4★ Magical Girl Pull Rate Doubled!",
	// 			start: "dec 18 2023, 16:00",
	// 			end: "jan 12 2024, 23:59",
	// 			markers:
	// 			[
	// 			{
	// 				title: "Free pull 1",
	// 				time: "dec 18 2023, 00:00",
	// 				type: "star"
	// 			},
	// 			{
	// 				title: "Free pull 2",
	// 				time: "dec 19 2023, 0:00",
	// 				type: "star"
	// 			},
	// 			{
	// 				title: "Free pull 3",
	// 				time: "dec 20 2023, 0:00",
	// 				type: "star"
	// 			},
	// 			]
    //         }
    //     ]
    // },
	
];
