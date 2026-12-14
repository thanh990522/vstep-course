const DATA = {
  "task1": [
    {
      "id": "t1_01",
      "type": "Request",
      "title": "Join a hobby club",
      "tone": "Formal / Neutral",
      "prompt": "You have recently moved to a new city and want to join a local hobby club. Write an email to the club manager.",
      "bullets": [
        "Introduce yourself and say which hobby you are interested in.",
        "Ask about the activities and meeting times.",
        "Ask about the membership fee and how to join."
      ],
      "wordbank": [
        "be interested in",
        "join the club",
        "weekly meeting",
        "take part in",
        "membership fee",
        "registration form"
      ],
      "opening": "I am writing to ask for some information about your photography club.",
      "plan": [
        "Introduce yourself + photography interest",
        "Activities + meeting schedule",
        "Fee + registration process"
      ],
      "model": "Dear Sir or Madam,\n\nI am writing to ask for some information about your photography club. I recently moved to the area and I am very interested in photography, especially taking pictures of nature and city life.\n\nCould you please tell me what activities the club organizes? I would also like to know how often members meet and whether the meetings are held in the evening or at weekends. As I work during the day, a weekend meeting would be more convenient for me.\n\nIn addition, could you let me know how much the membership fee is and what I need to do to join? Please also tell me if beginners are welcome because I am still learning how to use my camera well.\n\nI look forward to hearing from you.\n\nKind regards,\nMinh"
    },
    {
      "id": "t1_02",
      "type": "Request",
      "title": "Ask about a painting class",
      "tone": "Formal / Neutral",
      "prompt": "You saw an advertisement for a weekend painting class and would like more information. Write an email to the course organizer.",
      "bullets": [
        "Say why you are interested in the class.",
        "Ask about the schedule and class size.",
        "Ask what materials you need to bring."
      ],
      "wordbank": [
        "weekend class",
        "beginner",
        "class schedule",
        "art materials",
        "provide equipment",
        "bring my own"
      ],
      "opening": "I am writing to ask for more information about your weekend painting class.",
      "plan": [
        "Interest + beginner level",
        "Schedule + number of students",
        "Materials/equipment"
      ],
      "model": "Dear Sir or Madam,\n\nI am writing to ask for more information about your weekend painting class. I have always enjoyed drawing, and I would now like to learn basic painting techniques. I am a beginner, so I am looking for a class that is suitable for people with little experience.\n\nCould you please tell me what time the class starts and how long each lesson lasts? I would also like to know how many students are usually in one class because I prefer a small group where the teacher can give individual help.\n\nFinally, could you let me know what art materials I need to bring? I am not sure whether paint, brushes and paper are provided by the course or whether students need to buy their own materials.\n\nThank you for your help. I look forward to your reply.\n\nKind regards,\nLan"
    },
    {
      "id": "t1_03",
      "type": "Invitation",
      "title": "Invite a friend to a photography exhibition",
      "tone": "Informal",
      "prompt": "Your local photography club is holding an exhibition. Write an email to a friend and invite them to go with you.",
      "bullets": [
        "Give the date and place of the exhibition.",
        "Explain why you think your friend will enjoy it.",
        "Suggest what you can do after the exhibition."
      ],
      "wordbank": [
        "photography exhibition",
        "take place",
        "local artists",
        "be interested in",
        "afterwards",
        "grab something to eat"
      ],
      "opening": "I’m writing because there’s a photography exhibition next Saturday and I’d love you to come with me.",
      "plan": [
        "Date/place",
        "Why friend would enjoy it",
        "Plan after exhibition"
      ],
      "model": "Hi Anna,\n\nHow are you? I’m writing because there’s a photography exhibition next Saturday and I’d love you to come with me.\n\nThe exhibition will take place at the City Cultural Centre from 2 p.m. to 6 p.m. It is organized by my local photography club, and there will be pictures of nature, travel and everyday life by local photographers. I think you’ll really enjoy it because you always take great photos when we travel, and you told me you wanted to learn more about photography.\n\nAfter the exhibition, we could go to the café across from the centre and have something to eat. If the weather is nice, we could also walk around the park nearby and take some photos ourselves.\n\nLet me know if you’re free. I hope you can come!\n\nBest wishes,\nMinh"
    },
    {
      "id": "t1_04",
      "type": "Thank-you",
      "title": "Thank a friend for a guitar",
      "tone": "Informal",
      "prompt": "A friend gave you a second-hand guitar to help you start a new hobby. Write an email to thank your friend.",
      "bullets": [
        "Thank your friend for the guitar.",
        "Say what you have done with it so far.",
        "Explain your plans for learning to play."
      ],
      "wordbank": [
        "thank you so much",
        "second-hand guitar",
        "practise chords",
        "online lesson",
        "learn a song",
        "really appreciate"
      ],
      "opening": "Thank you so much for giving me your guitar.",
      "plan": [
        "Thank them",
        "What you have practised",
        "Future learning plan"
      ],
      "model": "Hi David,\n\nThank you so much for giving me your guitar. It was really kind of you, and I really appreciate it because I have wanted to learn to play for a long time.\n\nI have already started practising with it. At the moment, I can play a few simple chords, and I have watched several beginner lessons online. My fingers still hurt a little after practising, but I’m enjoying the challenge. The guitar also sounds much better than I expected for a second-hand instrument.\n\nI’m planning to practise for about thirty minutes every evening. My first goal is to learn one complete song by the end of the month. After that, I may join a beginner music class near my house.\n\nThanks again for helping me start this new hobby. I hope I can play something for you soon!\n\nBest wishes,\nNam"
    },
    {
      "id": "t1_05",
      "type": "Apology",
      "title": "Missed a cycling trip",
      "tone": "Informal",
      "prompt": "You promised to join a cycling trip with a friend but could not go. Write an email to your friend.",
      "bullets": [
        "Apologize for not joining the trip.",
        "Explain why you could not go.",
        "Suggest another time to go cycling together."
      ],
      "wordbank": [
        "really sorry",
        "couldn’t make it",
        "felt unwell",
        "change of plan",
        "next weekend",
        "make it up to you"
      ],
      "opening": "I’m really sorry that I couldn’t join the cycling trip yesterday.",
      "plan": [
        "Apology",
        "Reason",
        "New cycling plan"
      ],
      "model": "Hi Tom,\n\nI’m really sorry that I couldn’t join the cycling trip yesterday. I know we had planned it for several days, so I feel bad about changing the plan at the last minute.\n\nOn Saturday night, I started feeling unwell and had a bad headache. I hoped I would feel better in the morning, but unfortunately I still felt tired and decided that cycling for several hours was not a good idea. I should have messaged you earlier, and I’m sorry for making you wait.\n\nCould we go cycling next Sunday instead? The weather forecast looks good, and I’m free all day. We could start early, cycle along the river and stop somewhere for lunch.\n\nI hope you had a good trip anyway. Let me know if next Sunday works for you.\n\nTake care,\nMinh"
    },
    {
      "id": "t1_06",
      "type": "Complaint",
      "title": "Complaint about a dance class",
      "tone": "Formal",
      "prompt": "You joined a beginner dance class, but the class was very different from the advertisement. Write an email to the course manager.",
      "bullets": [
        "Explain what the advertisement promised.",
        "Describe the problems with the class.",
        "Say what you would like the manager to do."
      ],
      "wordbank": [
        "beginner class",
        "advertisement",
        "too advanced",
        "class size",
        "individual help",
        "request a refund"
      ],
      "opening": "I am writing to complain about the beginner dance class that I attended last Saturday.",
      "plan": [
        "What ad promised",
        "Problems",
        "Requested solution"
      ],
      "model": "Dear Manager,\n\nI am writing to complain about the beginner dance class that I attended last Saturday. The advertisement said that the class was suitable for complete beginners and that there would be no more than twelve students.\n\nUnfortunately, the class was very different from this description. There were more than twenty-five students, so the teacher could not give much individual help. In addition, most of the activities were quite advanced. I had never taken a dance class before, and I found it very difficult to follow the lesson.\n\nI joined the course because I wanted a friendly introduction to dancing, but the class was not suitable for my level. I would therefore like to request a refund or the chance to move to a real beginner class with a smaller group.\n\nI hope you can solve this problem soon.\n\nYours sincerely,\nHa"
    },
    {
      "id": "t1_07",
      "type": "Arrangement",
      "title": "Change a pottery class schedule",
      "tone": "Neutral",
      "prompt": "You are taking a pottery course but can no longer attend your usual class. Write an email to your instructor.",
      "bullets": [
        "Explain why you cannot attend your normal class.",
        "Ask if you can move to another class.",
        "Say which days and times are convenient for you."
      ],
      "wordbank": [
        "attend the class",
        "work schedule",
        "change groups",
        "available",
        "weekday evening",
        "Saturday morning"
      ],
      "opening": "I am writing because I can no longer attend my usual pottery class on Tuesday evenings.",
      "plan": [
        "Reason for change",
        "Request another group",
        "Available times"
      ],
      "model": "Dear Ms Lee,\n\nI am writing because I can no longer attend my usual pottery class on Tuesday evenings. My work schedule has recently changed, and I now have to stay at work until 8 p.m. on Tuesdays.\n\nWould it be possible for me to move to another class? I have really enjoyed the course so far and do not want to stop learning. I am available on Thursday evenings after 6 p.m. and at any time on Saturday morning. If there is space in either of these classes, I would be very happy to change groups.\n\nPlease let me know if this is possible and whether I need to complete any form or pay an extra fee for the change.\n\nThank you very much for your help.\n\nKind regards,\nMai"
    },
    {
      "id": "t1_08",
      "type": "Advice",
      "title": "Recommend a hobby to a stressed friend",
      "tone": "Informal",
      "prompt": "A friend says they are stressed and want to start a relaxing hobby. Write an email giving advice.",
      "bullets": [
        "Recommend a hobby.",
        "Explain why it may help your friend.",
        "Give advice on how to start."
      ],
      "wordbank": [
        "relaxing hobby",
        "reduce stress",
        "easy to start",
        "begin with",
        "simple equipment",
        "practise regularly"
      ],
      "opening": "I think you should try gardening because it’s relaxing and easy to start.",
      "plan": [
        "Recommend hobby",
        "Benefits",
        "How to begin"
      ],
      "model": "Hi Sarah,\n\nSorry to hear that you’ve been feeling stressed recently. I think you should try gardening because it’s relaxing and easy to start.\n\nGardening can help you spend less time looking at screens and give you a quiet activity to focus on. You do not need a large garden either. You can start with a few small plants on a balcony or near a window. Looking after plants for even fifteen or twenty minutes can be a nice break after a busy day.\n\nI suggest starting with easy plants such as herbs or small flowers. You only need a few pots, some soil and basic tools. There are also many simple videos online for beginners.\n\nDon’t worry about doing everything perfectly. Just enjoy the process and see if it helps you relax.\n\nTake care,\nLan"
    },
    {
      "id": "t1_09",
      "type": "Arrangement",
      "title": "Plan a hiking day",
      "tone": "Informal",
      "prompt": "You and a friend want to start hiking as a hobby. Write an email to arrange your first hiking day.",
      "bullets": [
        "Suggest a place and date.",
        "Say what you should bring.",
        "Suggest how you will travel there."
      ],
      "wordbank": [
        "hiking trail",
        "next Sunday",
        "comfortable shoes",
        "bring water",
        "take the bus",
        "meet at"
      ],
      "opening": "How about going on our first hiking trip next Sunday?",
      "plan": [
        "Place/date",
        "What to bring",
        "Transport/meeting point"
      ],
      "model": "Hi Alex,\n\nHow about going on our first hiking trip next Sunday? I found an easy trail in Green Mountain Park, and it looks suitable for beginners like us. The walk takes about three hours, so we should have enough time to enjoy it without getting too tired.\n\nWe should both wear comfortable shoes and bring plenty of water. I’m also going to bring some sandwiches, fruit and sunscreen. The weather may be sunny, so a hat would be useful too.\n\nI think the easiest way to get there is by bus. We can take bus number 25 from Central Station at 7:30 a.m. Let’s meet in front of the station at 7:15 so we have enough time.\n\nLet me know if Sunday is good for you. I’m really looking forward to it!\n\nBest,\nMinh"
    },
    {
      "id": "t1_10",
      "type": "Thank-you",
      "title": "Thank a teacher for a hobby workshop",
      "tone": "Neutral",
      "prompt": "Your teacher organized a weekend photography workshop that you enjoyed. Write an email to thank your teacher.",
      "bullets": [
        "Thank your teacher.",
        "Say what you enjoyed most.",
        "Explain how you will use what you learned."
      ],
      "wordbank": [
        "workshop",
        "useful activity",
        "camera settings",
        "take better photos",
        "practical advice",
        "really appreciate"
      ],
      "opening": "Thank you very much for organizing the photography workshop last weekend.",
      "plan": [
        "Thank teacher",
        "Favorite part",
        "How learning will be used"
      ],
      "model": "Dear Mr Brown,\n\nThank you very much for organizing the photography workshop last weekend. I really enjoyed the session and learned many useful things.\n\nThe part I liked most was the outdoor activity because we could practise using different camera settings instead of only listening to explanations. Your advice about light and composition was especially helpful. I also enjoyed looking at the other students’ photos and discussing how they could be improved.\n\nI am going on a short trip with my family next month, so I plan to use what I learned to take better travel photos. I am also going to practise in the park near my home every weekend so that I can become more confident with my camera.\n\nThank you again for giving us such a useful and enjoyable workshop.\n\nBest regards,\nThanh"
    },
    {
      "id": "t1_11",
      "type": "Complaint",
      "title": "Faulty camera for a hobby",
      "tone": "Formal",
      "prompt": "You bought a camera online for your new photography hobby, but it has a problem. Write an email to the shop.",
      "bullets": [
        "Say when you bought the camera.",
        "Describe the problem.",
        "Say what solution you want."
      ],
      "wordbank": [
        "order number",
        "bought online",
        "battery problem",
        "not work properly",
        "replacement",
        "full refund"
      ],
      "opening": "I am writing about a camera that I bought from your online store last week.",
      "plan": [
        "Purchase details",
        "Fault",
        "Replacement/refund"
      ],
      "model": "Dear Customer Service,\n\nI am writing about a camera that I bought from your online store last week. My order number is 45821, and the camera was delivered to me on Tuesday.\n\nUnfortunately, the camera does not work properly. The battery becomes empty after only about twenty minutes, even when it has been fully charged. I followed the instructions in the manual and charged it several times, but the same problem continues. I bought the camera because I have recently started photography as a hobby, so I am disappointed that I cannot use it.\n\nI would like to ask for a replacement camera. If this model is not available, I would prefer a full refund. Please let me know how I should return the faulty item.\n\nI look forward to your reply.\n\nYours faithfully,\nMinh Ha"
    },
    {
      "id": "t1_12",
      "type": "Request",
      "title": "Ask about a library book club",
      "tone": "Formal / Neutral",
      "prompt": "You are interested in joining a book club at your local library. Write an email to the librarian.",
      "bullets": [
        "Say what kinds of books you enjoy.",
        "Ask how often the club meets.",
        "Ask whether you need to register before attending."
      ],
      "wordbank": [
        "book club",
        "fiction",
        "meet once a month",
        "discussion group",
        "register in advance",
        "new members"
      ],
      "opening": "I am writing to ask about the book club at your library.",
      "plan": [
        "Reading interests",
        "Meeting frequency",
        "Registration"
      ],
      "model": "Dear Librarian,\n\nI am writing to ask about the book club at your library. I enjoy reading fiction, especially mystery and travel stories, and I would like to meet other people who are interested in books.\n\nCould you please tell me how often the club meets? I work during the week, so I would also like to know whether meetings are held in the evening or at weekends. It would be helpful if you could tell me how long each meeting usually lasts.\n\nI would also like to know whether new members need to register before attending. If registration is necessary, please let me know if I can do it online or if I need to visit the library in person.\n\nThank you for your help. I hope I can join one of the meetings soon.\n\nKind regards,\nHoa"
    },
    {
      "id": "t1_13",
      "type": "Invitation",
      "title": "Invite a friend to a gardening event",
      "tone": "Informal",
      "prompt": "A community garden near your home is holding a weekend event. Write an email inviting a friend.",
      "bullets": [
        "Describe the event.",
        "Explain why you want your friend to come.",
        "Suggest what you can do together there."
      ],
      "wordbank": [
        "community garden",
        "plant flowers",
        "gardening workshop",
        "free event",
        "learn together",
        "have lunch"
      ],
      "opening": "There’s a gardening event near my house this weekend, and I think we should go together.",
      "plan": [
        "Event details",
        "Why invite friend",
        "Activities together"
      ],
      "model": "Hi Linh,\n\nThere’s a gardening event near my house this weekend, and I think we should go together.\n\nIt will be held at the community garden on Saturday morning from 8 a.m. to 12 p.m. There will be a short workshop for beginners, and visitors can learn how to plant flowers and grow simple vegetables at home. The event is free, and they will provide all the basic tools.\n\nI thought of you because you said you wanted a relaxing hobby that did not involve using your phone all the time. Gardening might be perfect for you, and it would be more fun if we learned together.\n\nWe could join the workshop, plant something and then have lunch at the small café nearby.\n\nAre you free on Saturday? I hope you can come!\n\nBest wishes,\nMai"
    },
    {
      "id": "t1_14",
      "type": "Apology",
      "title": "Damaged a borrowed guitar",
      "tone": "Informal / Neutral",
      "prompt": "You borrowed a guitar from a friend and accidentally damaged it. Write an email to your friend.",
      "bullets": [
        "Apologize for the damage.",
        "Explain how it happened.",
        "Offer a solution."
      ],
      "wordbank": [
        "borrowed guitar",
        "accidentally",
        "fell over",
        "small crack",
        "repair shop",
        "pay for the repair"
      ],
      "opening": "I’m really sorry, but I accidentally damaged the guitar I borrowed from you.",
      "plan": [
        "Apology",
        "Accident explanation",
        "Repair/replacement offer"
      ],
      "model": "Hi Daniel,\n\nI’m really sorry, but I accidentally damaged the guitar I borrowed from you. I know you take good care of it, so I feel terrible about what happened.\n\nYesterday evening, I put the guitar next to my desk after practising. While I was moving a chair, I hit the guitar stand by accident and the guitar fell onto the floor. There is now a small crack near the bottom. It can still be played, but I know it should be repaired properly.\n\nI have already found a guitar repair shop near my house, and I would like to take it there this week. Of course, I will pay for the repair. If you would prefer to choose a different shop, please tell me.\n\nI’m very sorry again. I hope I can fix the problem quickly.\n\nBest,\nMinh"
    },
    {
      "id": "t1_15",
      "type": "Giving information",
      "title": "Tell a friend about a school hobby fair",
      "tone": "Informal",
      "prompt": "Your school is organizing a hobby fair. Write an email to a friend who studies at another school.",
      "bullets": [
        "Explain what the hobby fair is.",
        "Describe some activities.",
        "Say why your friend should visit."
      ],
      "wordbank": [
        "hobby fair",
        "school clubs",
        "demonstration",
        "try new activities",
        "free entry",
        "meet students"
      ],
      "opening": "My school is having a hobby fair next Friday, and I think you’d really enjoy it.",
      "plan": [
        "What fair is",
        "Activities",
        "Reason to visit"
      ],
      "model": "Hi Emma,\n\nMy school is having a hobby fair next Friday, and I think you’d really enjoy it.\n\nThe fair is an event where all the school clubs introduce their activities to students and visitors. It starts at 3 p.m. in the main hall and there is no entry fee. There will be many different clubs, including photography, cooking, badminton, music and crafts.\n\nVisitors can do more than just look at displays. For example, the photography club will give a short demonstration, the cooking club will prepare simple snacks, and the music club will let people try different instruments.\n\nYou should come because you have been looking for a new hobby, and this is a good chance to try several activities in one afternoon. You can also meet some of my friends.\n\nLet me know if you can come!\n\nBest wishes,\nLan"
    },
    {
      "id": "t1_16",
      "type": "Request",
      "title": "Ask about a craft course",
      "tone": "Formal / Neutral",
      "prompt": "You are interested in a short handmade craft course advertised by a community centre. Write an email asking for information.",
      "bullets": [
        "Say why you are interested.",
        "Ask what crafts are taught.",
        "Ask about cost and whether materials are included."
      ],
      "wordbank": [
        "craft course",
        "handmade items",
        "beginner course",
        "course fee",
        "materials included",
        "make simple gifts"
      ],
      "opening": "I am writing to ask for more information about the handmade craft course at your community centre.",
      "plan": [
        "Interest",
        "Crafts taught",
        "Fee + materials"
      ],
      "model": "Dear Sir or Madam,\n\nI am writing to ask for more information about the handmade craft course at your community centre. I am interested in creative hobbies and would like to learn how to make simple handmade gifts for my friends and family.\n\nCould you please tell me what kinds of crafts are taught during the course? I am especially interested in paper crafts and simple decorations, but I would also be happy to try other activities. I would also like to know whether the course is suitable for complete beginners.\n\nFinally, could you tell me the total course fee and whether materials are included in the price? If students need to bring or buy anything themselves, please let me know what is required.\n\nThank you for your help. I look forward to hearing from you.\n\nKind regards,\nThao"
    }
  ],
  "task2": [
    {
      "id": "t2_01",
      "type": "Opinion",
      "title": "Hobbies are necessary for everyone",
      "prompt": "Some people believe that everyone should have at least one hobby. Do you agree or disagree?",
      "ideas": [
        "reduce stress and improve work-life balance",
        "develop useful skills and confidence"
      ],
      "wordbank": [
        "free time",
        "reduce stress",
        "develop skills",
        "feel relaxed",
        "work-life balance",
        "sense of achievement"
      ],
      "thesis": "I agree because hobbies help people relax and develop useful skills.",
      "model": "Many people believe that everyone should have at least one hobby in their free time. I agree with this view because hobbies can improve people’s well-being and help them develop useful abilities.\n\nOne important reason is that hobbies help people reduce stress. Modern life can be very busy because people have to study, work and take care of many responsibilities. Doing an enjoyable activity gives them a break from these pressures. For example, a person who enjoys gardening can spend thirty minutes looking after plants after work. During this time, they can stop thinking about work problems and feel more relaxed. This can help them return to their daily responsibilities with more energy.\n\nAnother benefit is that hobbies can help people learn new skills and become more confident. Someone who learns photography, cooking or a musical instrument usually improves little by little through regular practice. When they see progress, they can feel proud of themselves. Some hobby skills can also be useful in daily life. For instance, cooking can help people prepare healthier meals, while team sports can improve communication and cooperation.\n\nIn conclusion, I believe having a hobby is valuable for everyone. Hobbies are not only a form of entertainment; they can also reduce stress, build confidence and teach useful skills. Therefore, people should try to make some time for an activity they genuinely enjoy."
    },
    {
      "id": "t2_02",
      "type": "Opinion",
      "title": "Students should spend time on hobbies",
      "prompt": "Some people think students should focus only on their studies and should not spend much time on hobbies. Do you agree or disagree?",
      "ideas": [
        "hobbies reduce academic stress",
        "hobbies develop social and practical skills"
      ],
      "wordbank": [
        "academic pressure",
        "study-life balance",
        "teamwork",
        "concentration",
        "healthy routine",
        "manage time"
      ],
      "thesis": "I disagree because hobbies can support students’ health and personal development.",
      "model": "Some people believe students should spend almost all of their time studying and should avoid hobbies. I disagree with this idea because hobbies can support students’ mental health and help them develop important skills.\n\nFirst, hobbies give students a useful break from academic pressure. Studying for many hours without enough rest can make students tired and stressed. A hobby such as playing badminton, reading or drawing allows them to relax for a short time. After this break, they may return to their schoolwork with better concentration. For example, a student who exercises for thirty minutes after school may feel more energetic when doing homework in the evening.\n\nSecond, many hobbies teach skills that students cannot learn only from textbooks. Team sports can improve communication and cooperation, while activities such as music or painting can develop patience and creativity. Students also need to manage their time if they want to balance study with leisure. This can help them become more responsible.\n\nIn conclusion, I do not think students should focus only on academic work. Hobbies can reduce stress, improve concentration and teach useful personal and social skills. Students should therefore have a balanced schedule that includes both study and healthy leisure activities."
    },
    {
      "id": "t2_03",
      "type": "Discussion",
      "title": "Active hobbies or relaxing hobbies?",
      "prompt": "Some people prefer active hobbies such as sports, while others prefer relaxing hobbies such as reading or painting. Discuss both views and give your opinion.",
      "ideas": [
        "active hobbies improve physical health and social contact",
        "relaxing hobbies reduce stress and are convenient"
      ],
      "wordbank": [
        "physical health",
        "stay fit",
        "quiet activity",
        "relieve stress",
        "social activity",
        "personal preference"
      ],
      "thesis": "Both types are useful, but I prefer active hobbies because they improve both health and social life.",
      "model": "People choose different hobbies depending on their interests and lifestyle. Some prefer active hobbies such as football or cycling, while others enjoy quieter activities such as reading or painting. Both types have clear benefits, but I personally prefer active hobbies.\n\nOn the one hand, relaxing hobbies are convenient and can help people reduce stress. Reading, drawing or listening to music can usually be done at home and do not require much preparation. This is useful for people who have busy schedules or feel tired after work. Quiet hobbies can also help people focus and spend some peaceful time alone. For example, reading for half an hour before bed can be an enjoyable way to relax.\n\nOn the other hand, active hobbies improve physical health and often provide more social contact. Sports such as badminton or football help people exercise regularly and avoid sitting for long periods. Team activities also allow people to meet others and build friendships. In my view, these benefits are especially important because many people today spend a lot of time sitting at desks or using screens.\n\nIn conclusion, relaxing hobbies are valuable because they are peaceful and convenient, while active hobbies support fitness and social relationships. I prefer active hobbies because they give me both physical exercise and opportunities to spend time with other people."
    },
    {
      "id": "t2_04",
      "type": "Advantages / Disadvantages",
      "title": "Turning a hobby into a job",
      "prompt": "More people are trying to turn their hobbies into jobs or small businesses. What are the advantages and disadvantages of this development?",
      "ideas": [
        "earning money from something enjoyable",
        "pressure and risk of losing enjoyment"
      ],
      "wordbank": [
        "earn money",
        "personal interest",
        "small business",
        "financial risk",
        "customer expectations",
        "lose enjoyment"
      ],
      "thesis": "Turning a hobby into work can be rewarding, but it may also create financial pressure and reduce enjoyment.",
      "model": "Today, some people try to make money from hobbies such as photography, baking, crafts or gaming. Turning a hobby into a job can have several advantages, but it can also create some problems.\n\nOne important advantage is that people may enjoy their work more. If someone already loves an activity, they may feel more motivated to spend time improving their skills. A person who enjoys baking, for example, may be happy to make cakes for customers and learn new recipes. A hobby business can also provide extra income, which is useful for people who want to earn money outside their main job.\n\nHowever, there are also disadvantages. A hobby is usually something people do for pleasure, but it can become stressful when customers, deadlines and money are involved. A photographer who once took pictures for fun may feel pressure when clients expect perfect results. There is also financial risk because a small business may require money for equipment, advertising or materials, and there is no guarantee that it will succeed.\n\nIn conclusion, turning a hobby into a job can allow people to earn money from something they enjoy and develop their skills. However, it may also create stress and financial problems. People should therefore make the change carefully and perhaps begin on a small scale."
    },
    {
      "id": "t2_05",
      "type": "Problems / Solutions",
      "title": "People have no time for hobbies",
      "prompt": "Many adults say they are too busy to have hobbies. What problems can this cause, and what can people do to make more time for hobbies?",
      "ideas": [
        "stress and poor work-life balance",
        "schedule short hobby sessions and reduce unnecessary screen time"
      ],
      "wordbank": [
        "busy schedule",
        "free time",
        "stress",
        "make time for",
        "set a schedule",
        "reduce screen time"
      ],
      "thesis": "A lack of hobbies can increase stress, but people can make time by planning small regular periods for leisure.",
      "model": "Many adults today say that work and family responsibilities leave them no time for hobbies. This situation can have negative effects on their well-being, but there are several simple ways to create more time for leisure activities.\n\nOne problem is that people may become stressed when they do not have enough time to relax. If every day is filled with work and responsibilities, life can feel repetitive and tiring. People may also spend their small amount of free time using phones or watching short videos without feeling truly relaxed. Over time, this can lead to a poor work-life balance and less energy.\n\nOne solution is to schedule hobbies in the same way that people schedule other important activities. They do not need several hours. Even twenty or thirty minutes two or three times a week can be useful. People can also reduce unnecessary screen time. For example, someone who spends an hour on social media every evening could use part of that time for reading, exercise or music. Choosing a hobby that is easy to do at home can also make regular practice easier.\n\nIn conclusion, having no time for hobbies can increase stress and make life less balanced. By planning short periods of leisure and using free time more carefully, adults can still enjoy hobbies even when they have busy schedules."
    },
    {
      "id": "t2_06",
      "type": "Causes / Effects",
      "title": "Young people spend more time on digital hobbies",
      "prompt": "Many young people now spend more time on digital hobbies such as gaming and creating online content. What are the causes and effects of this trend?",
      "ideas": [
        "easy access to smartphones and online communities",
        "new skills and social connection but more screen time"
      ],
      "wordbank": [
        "digital hobby",
        "smartphone",
        "online community",
        "screen time",
        "creative skills",
        "face-to-face interaction"
      ],
      "thesis": "This trend is mainly caused by easy access to technology, and it brings both useful opportunities and concerns about screen time.",
      "model": "Digital hobbies such as gaming, video editing and creating online content have become very popular among young people. This trend is mainly caused by easy access to technology and online communities, and it has both positive and negative effects.\n\nOne main cause is that smartphones, computers and the internet are now widely available. Young people can start many digital hobbies without travelling anywhere or buying a lot of special equipment. Social media and online communities also make these activities more attractive because users can share their work, play with friends and learn from other people. For example, a teenager can learn basic video editing by watching free tutorials and then share a short video online.\n\nThis trend can have positive effects. Digital hobbies may develop creativity, problem-solving skills and technical knowledge. They can also help young people connect with others who have similar interests. However, spending too much time on screens can reduce physical activity and face-to-face communication. Some young people may also stay up late playing games or creating content, which can affect their sleep.\n\nIn conclusion, digital hobbies are growing because technology is easy to access and online communities are attractive. These hobbies can teach useful skills and provide social connection, but young people need to manage their screen time carefully."
    },
    {
      "id": "t2_07",
      "type": "Opinion",
      "title": "Schools should provide hobby clubs",
      "prompt": "Schools should provide more hobby clubs and after-school activities for students. Do you agree or disagree?",
      "ideas": [
        "clubs help students discover interests",
        "clubs develop social skills and reduce stress"
      ],
      "wordbank": [
        "after-school club",
        "discover interests",
        "make friends",
        "reduce stress",
        "teamwork",
        "school community"
      ],
      "thesis": "I agree because hobby clubs support both personal development and social connection.",
      "model": "Some people believe schools should provide more hobby clubs and after-school activities. I agree with this idea because these activities can help students discover their interests and develop important social skills.\n\nFirst, school clubs give students the chance to try activities that may not be available in normal lessons. For example, a school can offer photography, music, cooking, chess or sports clubs. A student may discover a new interest simply because the activity is easy to access at school. Hobbies can also reduce stress after a long day of academic study and make school life more enjoyable.\n\nSecond, clubs help students communicate with people outside their usual classes. Students who join a team or group need to cooperate, share ideas and sometimes solve problems together. This can improve teamwork and help shy students make new friends. It can also create a stronger school community because students with different backgrounds meet through a shared interest.\n\nIn conclusion, I believe schools should offer a wider range of hobby clubs. These activities help students explore their interests, relax and develop social skills. Schools do not need expensive facilities for every club; even simple activities can give students valuable experiences outside the classroom."
    },
    {
      "id": "t2_08",
      "type": "Discussion",
      "title": "Hobbies alone or with other people?",
      "prompt": "Some people think hobbies are more enjoyable when done with other people, while others prefer hobbies they can do alone. Discuss both views and give your opinion.",
      "ideas": [
        "group hobbies create friendship and motivation",
        "solo hobbies give freedom and quiet time"
      ],
      "wordbank": [
        "group activity",
        "shared interest",
        "motivation",
        "personal space",
        "own pace",
        "social connection"
      ],
      "thesis": "Both are useful, but I prefer a mixture because social and personal hobbies meet different needs.",
      "model": "Hobbies can be enjoyed either alone or with other people. Some people prefer group activities because they are social, while others enjoy hobbies that give them personal space. I believe both types are useful and people can benefit from having a mixture of them.\n\nGroup hobbies can be more enjoyable because people share the experience with others. Activities such as football, dance classes or book clubs give participants regular opportunities to talk, cooperate and make friends. Other people can also provide motivation. For example, someone may exercise more regularly if friends are waiting for them at a sports club.\n\nHowever, hobbies done alone have different benefits. Reading, drawing or practising a musical instrument allows people to choose their own schedule and move at their own pace. Solo hobbies can also provide quiet time after a busy day. A person who works with many people may especially value an activity that can be done peacefully at home.\n\nIn conclusion, group hobbies are useful for social connection and motivation, while solo hobbies provide freedom and personal space. In my opinion, the best choice is to have both kinds if possible because they provide different benefits and can suit different moods and situations."
    },
    {
      "id": "t2_09",
      "type": "Advantages / Disadvantages",
      "title": "Expensive hobbies",
      "prompt": "Some modern hobbies require expensive equipment or membership fees. What are the advantages and disadvantages of spending a lot of money on a hobby?",
      "ideas": [
        "better equipment can improve experience and motivation",
        "high cost can create pressure and limit access"
      ],
      "wordbank": [
        "expensive equipment",
        "membership fee",
        "quality",
        "motivation",
        "financial pressure",
        "affordable option"
      ],
      "thesis": "Spending money can improve a hobby experience, but high costs may create financial pressure and make hobbies less accessible.",
      "model": "Some hobbies, such as photography, cycling, golf or collecting, can require a large amount of money. Spending money on a hobby can improve the experience, but it also has disadvantages.\n\nOne advantage is that good equipment can make an activity easier or more enjoyable. For example, a person who is serious about photography may get clearer pictures and more useful features from a better camera. Paying for a sports club can also provide safe facilities, professional instruction and regular opportunities to practise. When people invest money in an activity, they may feel more motivated to continue it.\n\nHowever, an expensive hobby can create financial pressure. People may buy equipment they cannot really afford or continue paying high membership fees even when they do not use the facilities often. High costs can also stop beginners from trying an activity. For example, someone may be interested in cycling but decide not to start because good bicycles are too expensive.\n\nIn conclusion, spending money on a hobby can provide better equipment, instruction and motivation. However, hobbies should not create financial problems. People should consider their budget carefully and look for affordable ways to begin before buying expensive items."
    },
    {
      "id": "t2_10",
      "type": "Opinion",
      "title": "Parents should choose children's hobbies",
      "prompt": "Some parents choose hobbies and after-school activities for their children. Others think children should choose for themselves. What is your opinion?",
      "ideas": [
        "children are more motivated when they choose",
        "parents can guide choices for safety and balance"
      ],
      "wordbank": [
        "personal interest",
        "motivation",
        "parental guidance",
        "make a choice",
        "safe activity",
        "balanced schedule"
      ],
      "thesis": "Children should usually choose their own hobbies, while parents should provide guidance and reasonable limits.",
      "model": "Parents often want their children to use free time in a useful way, so some choose hobbies and after-school activities for them. In my opinion, children should usually be allowed to choose their own hobbies, although parents should still provide guidance.\n\nThe main reason is motivation. Children are more likely to continue an activity when they are genuinely interested in it. If a child loves drawing but is forced to attend football practice, they may become bored and stop trying. In contrast, choosing an activity can make children feel responsible for their own interests and encourage them to practise regularly.\n\nHowever, parents still have an important role. They can help children understand the cost, safety and time required for different hobbies. They can also make sure that an activity does not affect schoolwork or health. For example, a parent might allow a child to choose gaming as a hobby but set reasonable limits on screen time.\n\nIn conclusion, I believe children should have the main voice when choosing hobbies because personal interest increases motivation. Parents should not control every choice, but they should guide children toward safe, affordable and balanced activities."
    },
    {
      "id": "t2_11",
      "type": "Discussion",
      "title": "Traditional hobbies vs modern hobbies",
      "prompt": "Some people prefer traditional hobbies such as gardening and crafts, while others prefer modern hobbies based on technology. Discuss both views and give your opinion.",
      "ideas": [
        "traditional hobbies are hands-on and preserve skills",
        "modern hobbies are accessible and connect people online"
      ],
      "wordbank": [
        "traditional hobby",
        "hands-on activity",
        "technology",
        "online community",
        "learn skills",
        "screen time"
      ],
      "thesis": "Both are valuable, but traditional hobbies are especially important because they provide hands-on experiences in a digital world.",
      "model": "People today can choose from both traditional hobbies, such as gardening and crafts, and modern technology-based hobbies, such as gaming or video editing. Both types have advantages, but I believe traditional hobbies remain especially valuable.\n\nModern hobbies are popular because they are easy to access. With a smartphone or computer, people can play games, edit photos, make videos or join online communities from home. These activities can teach useful technical skills and help people connect with others around the world. For young people in particular, digital hobbies can be creative and social.\n\nTraditional hobbies, however, provide important hands-on experiences. Gardening, cooking, sewing or making crafts involves working with real materials and can give people a break from screens. Some traditional activities also help preserve cultural or family skills. For example, learning a traditional craft from an older family member can be both enjoyable and meaningful.\n\nIn conclusion, modern hobbies offer convenience, technical skills and online connections, while traditional hobbies provide practical experiences and time away from screens. I personally think both should be encouraged, but traditional hobbies deserve special attention because modern life is already highly digital."
    },
    {
      "id": "t2_12",
      "type": "Problems / Solutions",
      "title": "Children spend less time on outdoor hobbies",
      "prompt": "Many children spend less time on outdoor hobbies than in the past. What problems can this cause, and how can parents and schools encourage more outdoor activities?",
      "ideas": [
        "less physical activity and fewer face-to-face experiences",
        "parents/schools provide safe regular opportunities"
      ],
      "wordbank": [
        "outdoor activity",
        "physical exercise",
        "screen time",
        "safe environment",
        "school club",
        "family activity"
      ],
      "thesis": "Less outdoor play can affect health and social life, so families and schools should create regular opportunities for outdoor hobbies.",
      "model": "Many children now spend a large part of their free time indoors using phones, computers and other devices. As a result, they may spend less time on outdoor hobbies. This can create health and social problems, but parents and schools can encourage more outdoor activity.\n\nOne problem is that children may not get enough physical exercise. Outdoor hobbies such as cycling, football or walking help children stay active and develop healthy habits. Spending most free time sitting can reduce fitness and may also affect sleep. Another problem is that children may have fewer opportunities to communicate face to face with friends and learn teamwork through real activities.\n\nParents can help by planning regular outdoor activities such as family walks, cycling trips or visits to parks. These activities do not need to be expensive. Schools can also provide more after-school sports clubs or nature activities and make sure students have safe places to play. Limiting unnecessary screen time at home can give children more time for these hobbies.\n\nIn conclusion, spending less time outdoors may reduce children’s physical activity and social experience. Parents and schools can improve the situation by offering safe, enjoyable and regular opportunities for outdoor hobbies."
    },
    {
      "id": "t2_13",
      "type": "Causes / Effects",
      "title": "Hobbies are shared on social media",
      "prompt": "People increasingly share their hobbies on social media. Why is this happening, and what effects does it have on the way people enjoy hobbies?",
      "ideas": [
        "easy sharing and desire for feedback/community",
        "motivation and learning but pressure to compare"
      ],
      "wordbank": [
        "share online",
        "social media",
        "feedback",
        "online community",
        "motivation",
        "compare with others"
      ],
      "thesis": "People share hobbies online for connection and feedback; this can increase motivation but can also create unhealthy comparison.",
      "model": "People increasingly post photos, videos and other content about their hobbies on social media. This happens because online platforms make sharing easy and allow people to connect with others who have similar interests. The trend can have both positive and negative effects.\n\nOne reason people share hobbies online is that they want feedback and social connection. A person who enjoys painting, cooking or photography can show their work to many people in a few seconds. They can receive comments, advice and encouragement from online communities. Social media also helps hobbyists discover new ideas and learn techniques from people they may never meet in person.\n\nThis can increase motivation because people may practise more when they have a community that supports them. However, it can also change a hobby from a relaxing activity into something people do for likes or attention. Some users may compare their work with highly skilled creators and feel disappointed. They may also spend more time recording and posting an activity than actually enjoying it.\n\nIn conclusion, people share hobbies on social media because it provides easy communication and feedback. This can support learning and motivation, but users should avoid excessive comparison and remember that a hobby should still be enjoyable for them personally."
    },
    {
      "id": "t2_14",
      "type": "Opinion",
      "title": "Local governments should provide hobby facilities",
      "prompt": "Local governments should spend more money on public facilities for hobbies and leisure activities. Do you agree or disagree?",
      "ideas": [
        "facilities improve health and social connection",
        "public spaces make hobbies accessible to low-income residents"
      ],
      "wordbank": [
        "public facility",
        "sports centre",
        "community centre",
        "accessible",
        "local residents",
        "public health"
      ],
      "thesis": "I agree because public hobby facilities improve health and make leisure activities more accessible.",
      "model": "Some people think local governments should spend more money on public facilities for hobbies and leisure activities. I agree because these facilities can improve community health and make useful activities available to more people.\n\nFirst, public facilities encourage people to be more active and social. Parks, sports centres, libraries and community centres give local residents safe places to exercise, read, learn new skills or join clubs. For example, a public badminton court or walking area can help people exercise regularly without travelling far. Community hobby classes can also help people meet neighbours and reduce social isolation.\n\nSecond, public facilities make hobbies more accessible to people who cannot afford private clubs. Some sports centres, music classes or hobby courses are expensive. If local governments provide low-cost or free options, children, students and lower-income families can still take part. This can create a fairer community where leisure opportunities are not only available to people with more money.\n\nIn conclusion, I believe local governments should invest in public hobby and leisure facilities. These places can support physical and mental health, strengthen communities and give more residents the chance to enjoy useful activities."
    },
    {
      "id": "t2_15",
      "type": "Advantages / Disadvantages",
      "title": "Learning hobbies online",
      "prompt": "Many people now learn hobbies through online videos and courses instead of attending face-to-face classes. What are the advantages and disadvantages?",
      "ideas": [
        "cheap flexible access to instruction",
        "less direct feedback and social interaction"
      ],
      "wordbank": [
        "online tutorial",
        "flexible",
        "learn at home",
        "direct feedback",
        "face-to-face class",
        "practical skill"
      ],
      "thesis": "Online hobby learning is convenient and affordable, but it may provide less personal feedback and social contact.",
      "model": "Many people now learn hobbies such as cooking, drawing, music and photography through online videos or courses. This method has several advantages, but it also has some disadvantages compared with face-to-face classes.\n\nThe biggest advantage is convenience. Learners can study at home and choose a time that fits their schedule. Many online tutorials are free or inexpensive, so people can try a hobby before paying for a full course. They can also pause a video and repeat difficult steps. For example, someone learning guitar can watch the same chord lesson several times until they understand it.\n\nHowever, online learning provides less direct feedback. A video cannot always tell learners when they are making a mistake. In activities such as dance, music or crafts, a teacher may need to watch a learner closely and correct their technique. Online learning can also be less social because learners may practise alone rather than meeting classmates with the same interest.\n\nIn conclusion, learning hobbies online is flexible, affordable and easy to access, but it may offer less personal guidance and interaction. A good approach may be to use online materials for basic learning and attend face-to-face classes when more detailed help is needed."
    },
    {
      "id": "t2_16",
      "type": "Opinion",
      "title": "Competitive hobbies are good for young people",
      "prompt": "Some hobbies involve competition, such as sports, chess or gaming. Do you think competitive hobbies are good for young people?",
      "ideas": [
        "teach effort, discipline and handling results",
        "too much pressure can reduce enjoyment"
      ],
      "wordbank": [
        "competition",
        "self-discipline",
        "motivation",
        "teamwork",
        "pressure",
        "accept defeat"
      ],
      "thesis": "Competitive hobbies can be good if the focus remains on learning and enjoyment rather than only winning.",
      "model": "Many young people take part in hobbies that include competition, such as sports, chess or gaming. I believe competitive hobbies can be beneficial if young people are taught to focus on effort and learning instead of only winning.\n\nOne advantage is that competition can increase motivation. Young people may practise more regularly because they want to improve their performance. Competitive hobbies can also teach self-discipline, teamwork and how to deal with both success and failure. For example, a child who loses a badminton match can learn to identify weaknesses, practise and try again. These are useful lessons for school and later life.\n\nHowever, competition can become harmful if there is too much pressure. Some parents or coaches may care too much about results, and young people can become stressed or stop enjoying the activity. Winning should not be the only goal. Adults should encourage children to respect other participants and see mistakes as part of learning.\n\nIn conclusion, competitive hobbies can help young people become motivated, disciplined and confident. However, these benefits are strongest when competition remains friendly and the main purpose of the hobby is still personal development and enjoyment."
    },
    {
      "id": "t2_17",
      "type": "Two-part Question",
      "title": "Why people change hobbies",
      "prompt": "People often change their hobbies as they get older. Why does this happen? Is changing hobbies generally a positive or negative thing?",
      "ideas": [
        "lifestyle, health, money and interests change",
        "positive because people find better-fit activities and learn new skills"
      ],
      "wordbank": [
        "interests change",
        "lifestyle",
        "free time",
        "new experience",
        "try something new",
        "personal development"
      ],
      "thesis": "People change hobbies because their lives and interests change, and this is generally positive because it brings new experiences.",
      "model": "People often enjoy different hobbies at different stages of life. This happens because their interests, responsibilities and physical abilities change. In my opinion, changing hobbies is generally positive because it allows people to discover new interests and skills.\n\nOne reason hobbies change is that people’s lifestyles become different. A teenager may have time to play football every afternoon, but an adult with a full-time job may prefer a hobby that can be done at home. Money and health can also affect choices. For example, an older person may stop playing a very active sport and begin gardening or walking instead. People can also simply become bored with an old hobby and want a new challenge.\n\nI believe changing hobbies is mostly positive. Trying a new activity can make life more interesting and help people learn skills they did not have before. It can also help them find activities that are more suitable for their current situation. Of course, constantly changing hobbies without giving any of them enough time may make it difficult to develop a skill.\n\nIn conclusion, people change hobbies because their lives, needs and interests develop over time. This is usually positive because new hobbies can provide fresh experiences, new skills and activities that better fit a person’s current lifestyle."
    },
    {
      "id": "t2_18",
      "type": "Two-part Question",
      "title": "Why hobbies help people make friends",
      "prompt": "Many people join hobby clubs to meet others. Why are hobbies a good way to make friends? What types of hobbies are best for building social relationships?",
      "ideas": [
        "shared interest makes conversation easier",
        "regular group hobbies with cooperation are especially social"
      ],
      "wordbank": [
        "shared interest",
        "make friends",
        "group activity",
        "meet regularly",
        "teamwork",
        "social relationship"
      ],
      "thesis": "Hobbies make friendship easier because people already share an interest, and regular group activities are especially effective.",
      "model": "Many people join clubs or classes not only to learn an activity but also to meet other people. Hobbies are a good way to build friendships because participants already have something in common. In my view, hobbies that involve regular group interaction are especially useful for social relationships.\n\nA shared interest makes it easier for people to start conversations. When people join a photography club, sports team or cooking class, they already have a topic to discuss. They can ask questions, share experiences and help each other improve. Meeting regularly also gives friendships time to develop naturally. This can be especially helpful for someone who has recently moved to a new city or is normally shy.\n\nThe best hobbies for building social relationships are activities that require people to interact. Team sports are a clear example because players need to communicate and cooperate. Book clubs, dance classes and volunteer gardening groups can also be very social because members meet regularly and share ideas. Solo hobbies such as reading can still lead to friendships if people join a club related to the activity.\n\nIn conclusion, hobbies help people make friends by providing a shared interest and repeated opportunities to communicate. Group hobbies that involve teamwork or discussion are particularly effective for creating strong social connections."
    }
  ]
};
