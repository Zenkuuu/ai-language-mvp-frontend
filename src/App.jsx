//http://localhost:5173/

import './App.css'
import { useState } from 'react'

const unit1Lesson1Questions = [
  {
    id: 1,
    question: 'How do you say this in English:',
    options: [
      'I like tea.',
      'I am like tea.',
      'I want tea every.',
      'Tea is liking me.',
    ],
    correctAnswer: 'I like tea.',
    explanation: 'Use "I like + noun" to talk about food or drink preferences.',
  },
  {
    id: 2,
    question: 'Choose the correct sentence.',
    options: [
      'I no like coffee.',
      'I don’t likes coffee.',
      'I not like coffee.',
      'I don’t like coffee.',
    ],
    correctAnswer: 'I don’t like coffee.',
    explanation: 'With "I", use "don’t + verb".',
  },
  {
    id: 3,
    question: 'What is the best sentence in a campus cafe?',
    options: [
      'Can I have water, please?',
      'Give water now.',
      'I taking one water.',
      'Water for me you do.',
    ],
    correctAnswer: 'Can I have water, please?',
    explanation: 'This is a polite and natural phrase for ordering.',
  },
  {
    id: 4,
    question: 'Choose the correct sentence.',
    options: [
      'I like pasta very much.',
      'I like very much pasta.',
      'I am liking pasta very much.',
      'I very like pasta much.',
    ],
    correctAnswer: 'I like pasta very much.',
    explanation: 'This is the natural word order in English.',
  },
  {
    id: 5,
    question: 'Which sentence is correct?',
    options: [
      'She doesn’t eat meat.',
      'She don’t eat meat.',
      'She doesn’t eats meat.',
      'She not eat meat.',
    ],
    correctAnswer: 'She doesn’t eat meat.',
    explanation: 'With "she", use "doesn’t + base verb".',
  },
  {
    id: 6,
    question: 'Choose the best answer in a cafe.',
    options: [
      'I’d like a sandwich, please.',
      'I like a sandwich now please me.',
      'Give me sandwich please now.',
      'I want sandwich to me.',
    ],
    correctAnswer: 'I’d like a sandwich, please.',
    explanation: '“I’d like…” is polite and natural for ordering.',
  },
  {
    id: 7,
    question: 'What is the correct sentence?',
    options: [
      'Do you like spicy food?',
      'Are you like spicy food?',
      'Does you like spicy food?',
      'You do like spicy food?',
    ],
    correctAnswer: 'Do you like spicy food?',
    explanation: 'Use "Do you like...?" to ask about preferences.',
  },
  {
    id: 8,
    question: 'Choose the correct sentence.',
    options: [
      'We usually cook in the shared kitchen.',
      'We usually cooks in the shared kitchen.',
      'We are usually cook in the shared kitchen.',
      'We cooking usually in the shared kitchen.',
    ],
    correctAnswer: 'We usually cook in the shared kitchen.',
    explanation: 'Use the base verb with "we" in the present simple.',
  },
  {
    id: 9,
    question: 'Pick the correct sentence.',
    options: [
      'He drinks coffee every morning.',
      'He drink coffee every morning.',
      'He is drink coffee every morning.',
      'He drinking coffee every morning.',
    ],
    correctAnswer: 'He drinks coffee every morning.',
    explanation: 'With "he", use verb + s in the present simple.',
  },
  {
    id: 10,
    question: 'Choose the best sentence.',
    options: [
      'Can I get a tea and a cake, please?',
      'Can I getting tea and cake, please?',
      'I get tea and cake please can?',
      'Give me tea and cake can I.',
    ],
    correctAnswer: 'Can I get a tea and a cake, please?',
    explanation: 'This is a polite and natural way to order.',
  },
]

const unit2Lesson1Questions = [
  {
    id: 1,
    question: 'Choose the correct sentence about a university routine.',
    options: [
      'I have lectures on Monday.',
      'I am have lectures on Monday.',
      'I has lectures on Monday.',
      'I having lectures on Monday.',
    ],
    correctAnswer: 'I have lectures on Monday.',
    explanation: 'Use "I have" for present simple routines.',
  },
  {
    id: 2,
    question: 'Which sentence is correct?',
    options: [
      'She studies in the library every evening.',
      'She study in the library every evening.',
      'She studying in the library every evening.',
      'She studys in the library every evening.',
    ],
    correctAnswer: 'She studies in the library every evening.',
    explanation: 'With "she", use the verb + s in the present simple.',
  },
  {
    id: 3,
    question: 'Choose the best sentence.',
    options: [
      'We usually eat lunch after class.',
      'We usually eats lunch after class.',
      'We are usually eat lunch after class.',
      'We usual eat lunch after class.',
    ],
    correctAnswer: 'We usually eat lunch after class.',
    explanation: 'Use adverbs like "usually" before the main verb.',
  },
  {
    id: 4,
    question: 'How do you say this correctly?',
    options: [
      'He doesn’t go to the lab on Fridays.',
      'He don’t go to the lab on Fridays.',
      'He doesn’t goes to the lab on Fridays.',
      'He not go to the lab on Fridays.',
    ],
    correctAnswer: 'He doesn’t go to the lab on Fridays.',
    explanation: 'With "doesn’t", use the base form of the verb.',
  },
  {
    id: 5,
    question: 'Choose the correct question.',
    options: [
      'Do you study at home or on campus?',
      'Are you study at home or on campus?',
      'Does you study at home or on campus?',
      'You do study at home or on campus?',
    ],
    correctAnswer: 'Do you study at home or on campus?',
    explanation: 'Use "Do you...?" for present simple questions.',
  },
  {
    id: 6,
    question: 'Pick the correct sentence.',
    options: [
      'My seminar starts at 10 o’clock.',
      'My seminar start at 10 o’clock.',
      'My seminar is start at 10 o’clock.',
      'My seminar starting at 10 o’clock.',
    ],
    correctAnswer: 'My seminar starts at 10 o’clock.',
    explanation: 'Singular subjects take verb + s in the present simple.',
  },
  {
    id: 7,
    question: 'Which sentence is correct?',
    options: [
      'I don’t use my laptop in every lecture.',
      'I doesn’t use my laptop in every lecture.',
      'I not use my laptop in every lecture.',
      'I am not use my laptop in every lecture.',
    ],
    correctAnswer: 'I don’t use my laptop in every lecture.',
    explanation: 'With "I", use "don’t + base verb".',
  },
  {
    id: 8,
    question: 'Choose the best sentence.',
    options: [
      'They live in student accommodation near campus.',
      'They lives in student accommodation near campus.',
      'They are live in student accommodation near campus.',
      'They living in student accommodation near campus.',
    ],
    correctAnswer: 'They live in student accommodation near campus.',
    explanation: 'Use the base verb with "they" in the present simple.',
  },
  {
    id: 9,
    question: 'Choose the correct sentence with frequency.',
    options: [
      'I often revise in the evening.',
      'I revise often in the eveningly.',
      'I am often revise in the evening.',
      'I often revises in the evening.',
    ],
    correctAnswer: 'I often revise in the evening.',
    explanation: 'Use adverbs like "often" naturally before the main verb.',
  },
  {
    id: 10,
    question: 'What is the correct sentence?',
    options: [
      'Do your classes finish at 4 p.m.?',
      'Are your classes finish at 4 p.m.?',
      'Does your classes finish at 4 p.m.?',
      'Your classes do finish at 4 p.m.?',
    ],
    correctAnswer: 'Do your classes finish at 4 p.m.?',
    explanation: 'Use "Do" to ask present simple questions with plural subjects.',
  },
]

const unit2Lesson2Questions = [
  {
    id: 1,
    question: 'Choose the correct sentence about something happening now.',
    options: [
      'I am studying in the library right now.',
      'I study in the library right now.',
      'I am study in the library right now.',
      'I studying in the library right now.',
    ],
    correctAnswer: 'I am studying in the library right now.',
    explanation: 'Use present continuous for actions happening now.',
  },
  {
    id: 2,
    question: 'Which sentence is correct?',
    options: [
      'She is writing notes during the lecture.',
      'She writing notes during the lecture.',
      'She writes notes during the lecture now.',
      'She is write notes during the lecture.',
    ],
    correctAnswer: 'She is writing notes during the lecture.',
    explanation: 'Use "is + verb-ing" with "she".',
  },
  {
    id: 3,
    question: 'Choose the best sentence.',
    options: [
      'We are waiting outside the classroom.',
      'We waiting outside the classroom.',
      'We are wait outside the classroom.',
      'We waits outside the classroom.',
    ],
    correctAnswer: 'We are waiting outside the classroom.',
    explanation: 'Use "are + verb-ing" with "we".',
  },
  {
    id: 4,
    question: 'Pick the correct negative sentence.',
    options: [
      'He isn’t listening to the lecturer.',
      'He doesn’t listening to the lecturer.',
      'He not listening to the lecturer.',
      'He isn’t listen to the lecturer.',
    ],
    correctAnswer: 'He isn’t listening to the lecturer.',
    explanation: 'Negative present continuous is "isn’t + verb-ing".',
  },
  {
    id: 5,
    question: 'Choose the correct question.',
    options: [
      'Are they working on the group project?',
      'Do they working on the group project?',
      'They are working on the group project?',
      'Are they work on the group project?',
    ],
    correctAnswer: 'Are they working on the group project?',
    explanation: 'Use "Are they + verb-ing?" for present continuous questions.',
  },
  {
    id: 6,
    question: 'Which sentence is correct?',
    options: [
      'I am meeting my tutor this afternoon.',
      'I meeting my tutor this afternoon.',
      'I am meet my tutor this afternoon.',
      'I meet my tutor this afternoon now.',
    ],
    correctAnswer: 'I am meeting my tutor this afternoon.',
    explanation: 'Present continuous can also describe arranged near-future plans.',
  },
  {
    id: 7,
    question: 'Choose the best sentence.',
    options: [
      'The students are preparing for the seminar.',
      'The students preparing for the seminar.',
      'The students are prepare for the seminar.',
      'The students prepares for the seminar.',
    ],
    correctAnswer: 'The students are preparing for the seminar.',
    explanation: 'Use "are preparing" with plural subjects.',
  },
  {
    id: 8,
    question: 'Pick the correct sentence.',
    options: [
      'Why are you using your phone in class?',
      'Why do you using your phone in class?',
      'Why are you use your phone in class?',
      'Why you are using your phone in class?',
    ],
    correctAnswer: 'Why are you using your phone in class?',
    explanation: 'Question order is "Why are you + verb-ing?"',
  },
  {
    id: 9,
    question: 'Choose the correct sentence.',
    options: [
      'She is not feeling well today.',
      'She does not feeling well today.',
      'She is not feel well today.',
      'She not feeling well today.',
    ],
    correctAnswer: 'She is not feeling well today.',
    explanation: 'Use "is not + verb-ing" in the present continuous.',
  },
  {
    id: 10,
    question: 'What is the correct sentence?',
    options: [
      'We are revising for our exam this week.',
      'We revise for our exam this week now.',
      'We are revise for our exam this week.',
      'We revising for our exam this week.',
    ],
    correctAnswer: 'We are revising for our exam this week.',
    explanation: 'Use present continuous for temporary actions around now.',
  },
]

const unit2Lesson3Questions = [
  {
    id: 1,
    question: 'Choose the best sentence for a future plan.',
    options: [
      'I am going to start my essay tonight.',
      'I going to start my essay tonight.',
      'I will to start my essay tonight.',
      'I am start my essay tonight.',
    ],
    correctAnswer: 'I am going to start my essay tonight.',
    explanation: 'Use "am going to + base verb" for plans.',
  },
  {
    id: 2,
    question: 'Which sentence is correct?',
    options: [
      'She is going to join the debate society.',
      'She going to join the debate society.',
      'She is going join the debate society.',
      'She will joining the debate society.',
    ],
    correctAnswer: 'She is going to join the debate society.',
    explanation: 'Use "is going to + base verb" with "she".',
  },
  {
    id: 3,
    question: 'Pick the correct sentence for a quick decision.',
    options: [
      'I’ll help you with your notes.',
      'I’m going help you with your notes.',
      'I helping you with your notes.',
      'I’ll to help you with your notes.',
    ],
    correctAnswer: 'I’ll help you with your notes.',
    explanation: 'Use "will" for a quick decision made at the moment.',
  },
  {
    id: 4,
    question: 'Choose the correct sentence.',
    options: [
      'We are going to revise together after class.',
      'We going to revise together after class.',
      'We are going revise together after class.',
      'We will revising together after class.',
    ],
    correctAnswer: 'We are going to revise together after class.',
    explanation: 'Use "are going to + base verb" with "we".',
  },
  {
    id: 5,
    question: 'What is the best response?',
    options: [
      'I think I’ll stay in the library.',
      'I think I’m going stay in the library.',
      'I think I staying in the library.',
      'I think I will staying in the library.',
    ],
    correctAnswer: 'I think I’ll stay in the library.',
    explanation: 'Use "I’ll" naturally for opinions and quick decisions.',
  },
  {
    id: 6,
    question: 'Choose the correct negative sentence.',
    options: [
      'I’m not going to miss the seminar.',
      'I don’t going to miss the seminar.',
      'I’m not go to miss the seminar.',
      'I not going to miss the seminar.',
    ],
    correctAnswer: 'I’m not going to miss the seminar.',
    explanation: 'The correct negative form is "am not going to + verb".',
  },
  {
    id: 7,
    question: 'Pick the correct question.',
    options: [
      'Are you going to apply for the scholarship?',
      'Do you going to apply for the scholarship?',
      'You are going to apply for the scholarship?',
      'Are you go to apply for the scholarship?',
    ],
    correctAnswer: 'Are you going to apply for the scholarship?',
    explanation: 'Use "Are you going to + verb?" for future plans.',
  },
  {
    id: 8,
    question: 'Choose the best sentence.',
    options: [
      'They will probably finish the assignment tomorrow.',
      'They probably will finishing the assignment tomorrow.',
      'They are probably finish the assignment tomorrow.',
      'They will to finish the assignment tomorrow.',
    ],
    correctAnswer: 'They will probably finish the assignment tomorrow.',
    explanation: 'Use "will + base verb" for future predictions or expectations.',
  },
  {
    id: 9,
    question: 'Which sentence is correct?',
    options: [
      'My tutor is going to email the feedback later.',
      'My tutor going to email the feedback later.',
      'My tutor is going email the feedback later.',
      'My tutor will emailing the feedback later.',
    ],
    correctAnswer: 'My tutor is going to email the feedback later.',
    explanation: 'Use "is going to email" for a planned future action.',
  },
  {
    id: 10,
    question: 'Choose the correct sentence.',
    options: [
      'I’ll ask the lecturer after the seminar.',
      'I’ll asking the lecturer after the seminar.',
      'I am will ask the lecturer after the seminar.',
      'I ask the lecturer after the seminar will.',
    ],
    correctAnswer: 'I’ll ask the lecturer after the seminar.',
    explanation: 'Use "will + base verb" for a simple future action.',
  },
]

const unit2Lessons = [
  {
    id: 'unit2lesson1',
    title: 'Lesson 1 · Daily routine on campus',
    focus: 'Present simple: I have lectures on...',
  },
  {
    id: 'unit2lesson2',
    title: 'Lesson 2 · Library study habits',
    focus: 'Present continuous: what is happening now',
  },
  {
    id: 'unit2lesson3',
    title: 'Lesson 3 · Planning the week',
    focus: 'Future plans with going to and will',
  },
]

function ProgressRing({ value }) {
  return (
    <div className="progress-ring" style={{ '--progress': `${value}` }}>
      <div className="progress-ring-inner">
        <span>{value}%</span>
      </div>
    </div>
  )
}

function HomeScreen({ onNavigate, onToggleMenu, unit1Progress, unit2Progress }) {
  return (
    <div className="phone-shell">
      <header className="topbar">
        <div>
          <p className="topbar-label">Dashboard</p>
          <h1 className="topbar-title">Home</h1>
        </div>

        <button
          className="menu-btn"
          onClick={() => onToggleMenu(true)}
          aria-label="Open menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      <section className="hero-copy">
        <p className="hero-kicker">Daily English practice</p>
        <h2 className="hero-heading">Continue improving your English</h2>
        <p className="hero-text">
          Pick up where you left off, complete a short practice session, and
          use AI to help with university life.
        </p>
      </section>

      <section className="practice-card">
        <p className="practice-label">Today&apos;s practice</p>
        <h3 className="practice-title">Practice for 5 minutes</h3>
        <p className="practice-body">
          Review one mistake, complete one speaking prompt, and keep your
          university English streak going.
        </p>
        <button
          className="primary-btn"
          onClick={() => onNavigate('unit1lesson1')}
        >
          Start session
        </button>
      </section>

      <section className="lesson-list">
        <button
          className="lesson-card lesson-card-button"
          onClick={() => onNavigate('unit1lesson1')}
        >
          <div className="lesson-card-text">
            <p className="lesson-label">Continue lesson</p>
            <h2 className="lesson-title">Unit 1</h2>
            <p className="lesson-subtitle">Campus food and preferences</p>
          </div>
          <ProgressRing value={unit1Progress} />
        </button>

        <button
          className="lesson-card lesson-card-button"
          onClick={() => onNavigate('unit2')}
        >
          <div className="lesson-card-text">
            <p className="lesson-label">Open unit</p>
            <h2 className="lesson-title">Unit 2</h2>
            <p className="lesson-subtitle">
              University routines and grammar patterns
            </p>
          </div>
          <ProgressRing value={unit2Progress} />
        </button>
      </section>

      <button className="ai-button">AI</button>
    </div>
  )
}

function Unit2Screen({ onNavigate, onToggleMenu }) {
  return (
    <div className="phone-shell">
      <header className="topbar">
        <div>
          <p className="topbar-label">Unit 2</p>
          <h1 className="topbar-title">University routines</h1>
        </div>

        <button
          className="menu-btn"
          onClick={() => onToggleMenu(true)}
          aria-label="Open menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      <section className="lesson-screen-card">
        <p className="hero-text">
          Choose a lesson to practise present simple, present continuous, and
          future forms.
        </p>
      </section>

      <section className="unit2-lessons-card">
        <p className="practice-label">Unit 2 · University routines</p>
        <h3 className="unit2-title">Lessons in this unit</h3>

        <ul className="unit2-lessons-list">
          {unit2Lessons.map((lesson) => (
            <li key={lesson.id}>
              <button
                className="unit2-lesson-button"
                onClick={() => onNavigate(lesson.id)}
              >
                <div>
                  <p className="unit2-lesson-name">{lesson.title}</p>
                  <p className="unit2-lesson-focus">{lesson.focus}</p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

function ProgressScreen({
  onToggleMenu,
  progressPercent,
  completedLessons,
  totalLessons,
  answeredQuestions,
  totalQuestions,
}) {
  return (
    <div className="phone-shell">
      <header className="topbar">
        <div>
          <p className="topbar-label">Progress</p>
          <h1 className="topbar-title">Your progress</h1>
        </div>

        <button
          className="menu-btn"
          onClick={() => onToggleMenu(true)}
          aria-label="Open menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      <section className="lesson-screen-card">
        <p className="hero-text">
          You are at {progressPercent}% in your university English coursework.
        </p>

        <div className="progress-stats-grid">
          <div className="mini-stat-card">
            <strong>##</strong>
            <span>####</span>
          </div>
          <div className="mini-stat-card">
            <strong>{completedLessons}/{totalLessons}</strong>
            <span>Units</span>
          </div>
          <div className="mini-stat-card">
            <strong>{answeredQuestions}/{totalQuestions}</strong>
            <span>Questions</span>
          </div>
        </div>
      </section>
    </div>
  )
}

function LessonScreen({
  onNavigate,
  onToggleMenu,
  onFinishLesson,
  lessonLabel,
  lessonTitle,
  questions,
  resultKey,
}) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [showFeedback, setShowFeedback] = useState(false)
  const [score, setScore] = useState(0)

  const currentQuestion = questions[currentQuestionIndex]
  const isCorrect = selectedAnswer === currentQuestion.correctAnswer
  const isLastQuestion = currentQuestionIndex === questions.length - 1

  const handleSubmit = () => {
    if (!selectedAnswer) return
    setShowFeedback(true)
  }

  const handleNext = () => {
    const nextScore = isCorrect ? score + 1 : score

    if (isLastQuestion) {
      setScore(nextScore)
      onFinishLesson({
        key: resultKey,
        title: lessonTitle,
        score: nextScore,
        total: questions.length,
      })
      onNavigate('results')
      return
    }

    setScore(nextScore)
    setCurrentQuestionIndex((i) => i + 1)
    setSelectedAnswer('')
    setShowFeedback(false)
  }

  return (
    <div className="phone-shell">
      <header className="topbar">
        <div>
          <p className="topbar-label">{lessonLabel}</p>
          <h1 className="topbar-title">{lessonTitle}</h1>
        </div>

        <button
          className="menu-btn"
          onClick={() => onToggleMenu(true)}
          aria-label="Open menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      <section className="lesson-screen-card">
        <p className="practice-label">
          Question {currentQuestionIndex + 1} of {questions.length}
        </p>

        <h3 className="question-title">{currentQuestion.question}</h3>

        <div className="answer-options">
          {currentQuestion.options.map((option) => (
            <button
              key={option}
              className={`answer-option ${
                selectedAnswer === option ? 'selected' : ''
              }`}
              onClick={() => setSelectedAnswer(option)}
            >
              {option}
            </button>
          ))}
        </div>

        {!showFeedback ? (
          <button className="primary-btn full-width" onClick={handleSubmit}>
            Check answer
          </button>
        ) : (
          <div className={`feedback-box ${isCorrect ? 'correct' : 'wrong'}`}>
            <h4>{isCorrect ? 'Correct' : 'Not quite'}</h4>
            <p>{currentQuestion.explanation}</p>
            {!isCorrect && (
              <p>Correct answer: {currentQuestion.correctAnswer}</p>
            )}
            <button className="primary-btn full-width" onClick={handleNext}>
              {isLastQuestion ? 'See results' : 'Next question'}
            </button>
          </div>
        )}
      </section>
    </div>
  )
}

function ResultsScreen({ onNavigate, finalResult, onToggleMenu }) {
  return (
    <div className="phone-shell">
      <header className="topbar">
        <div>
          <p className="topbar-label">Results</p>
          <h1 className="topbar-title">Lesson complete</h1>
        </div>

        <button
          className="menu-btn"
          onClick={() => onToggleMenu(true)}
          aria-label="Open menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      <section className="lesson-screen-card">
        <h3 className="results-score">
          {finalResult.title}: {finalResult.score} / {finalResult.total}
        </h3>
        <p className="hero-text">
          Nice work. You completed the lesson and practised university English
          vocabulary, grammar, and everyday academic phrases.
        </p>

        <div className="results-actions">
          <button
            className="primary-btn full-width"
            onClick={() => onNavigate('progress')}
          >
            Go to progress
          </button>
          <button
            className="secondary-btn full-width"
            onClick={() => onNavigate('home')}
          >
            Back home
          </button>
        </div>
      </section>
    </div>
  )
}

function AIScreen({ onToggleMenu }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Hi! Ask me about grammar, vocabulary, polite phrases, or any question from your lesson.',
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

 const handleSend = async () => {
  if (!input.trim()) return

  const userMessage = {
    role: 'user',
    content: input,
  }

  const updatedMessages = [...messages, userMessage]
  setMessages(updatedMessages)
  setInput('')
  setLoading(true)

  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: updatedMessages,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.reply || data.error || 'Request failed')
    }

    setMessages([
      ...updatedMessages,
      {
        role: 'assistant',
        content: data.reply,
      },
    ])
  } catch (error) {
    console.error('Chat error:', error)

    setMessages([
      ...updatedMessages,
      {
        role: 'assistant',
        content: `Error: ${error.message}`,
      },
    ])
  } finally {
    setLoading(false)
  }
}

  return (
    <div className="phone-shell">
      <header className="topbar">
        <div>
          <p className="topbar-label">AI assistant</p>
          <h1 className="topbar-title">Chat</h1>
        </div>

        <button
          className="menu-btn"
          onClick={() => onToggleMenu(true)}
          aria-label="Open menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      <section className="chat-card">
        <div className="chat-messages">
          {messages.map((message, index) => (
            <div key={index} className={`chat-bubble ${message.role}`}>
              {message.content}
            </div>
          ))}

          {loading && (
            <div className="chat-bubble assistant">Typing...</div>
          )}
        </div>

        <div className="chat-input-row">
          <input
            className="chat-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about grammar or vocabulary..."
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSend()
            }}
          />
          <button className="primary-btn chat-send-btn" onClick={handleSend}>
            Send
          </button>
        </div>
      </section>
    </div>
  )
}

function App() {
  const [screen, setScreen] = useState('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [finalResult, setFinalResult] = useState({
    title: 'Lesson',
    score: 0,
    total: 0,
  })

  const [lessonResults, setLessonResults] = useState({
    unit1lesson1: {
      score: 0,
      total: unit1Lesson1Questions.length,
      completed: false,
    },
    unit2lesson1: {
      score: 0,
      total: unit2Lesson1Questions.length,
      completed: false,
    },
    unit2lesson2: {
      score: 0,
      total: unit2Lesson2Questions.length,
      completed: false,
    },
    unit2lesson3: {
      score: 0,
      total: unit2Lesson3Questions.length,
      completed: false,
    },
  })

  const handleNavigate = (target) => {
    setScreen(target)
    setIsMenuOpen(false)
  }

  const handleFinishLesson = ({ key, title, score, total }) => {
    setFinalResult({ title, score, total })

    setLessonResults((prev) => ({
      ...prev,
      [key]: {
        score,
        total,
        completed: true,
      },
    }))
  }

  const totalQuestions = Object.values(lessonResults).reduce(
    (sum, lesson) => sum + lesson.total,
    0
  )

  const answeredQuestions = Object.values(lessonResults).reduce(
    (sum, lesson) => sum + (lesson.completed ? lesson.score : 0),
    0
  )

  const completedLessons = Object.values(lessonResults).filter(
    (lesson) => lesson.completed
  ).length

  const totalLessons = Object.keys(lessonResults).length

  const progressPercent =
    totalQuestions > 0
      ? Math.round((answeredQuestions / totalQuestions) * 100)
      : 0

  const unit1Progress =
    lessonResults.unit1lesson1.total > 0
      ? Math.round(
          (lessonResults.unit1lesson1.score / lessonResults.unit1lesson1.total) *
            100
        )
      : 0

  const unit2Score =
    lessonResults.unit2lesson1.score +
    lessonResults.unit2lesson2.score +
    lessonResults.unit2lesson3.score

  const unit2Total =
    lessonResults.unit2lesson1.total +
    lessonResults.unit2lesson2.total +
    lessonResults.unit2lesson3.total

  const unit2Progress =
    unit2Total > 0 ? Math.round((unit2Score / unit2Total) * 100) : 0

  return (
    <main className="mobile-app">
      <div className="app-frame">
        {screen === 'home' && (
          <HomeScreen
            onNavigate={handleNavigate}
            onToggleMenu={setIsMenuOpen}
            unit1Progress={unit1Progress}
            unit2Progress={unit2Progress}
          />
        )}

        {screen === 'unit2' && (
          <Unit2Screen
            onNavigate={handleNavigate}
            onToggleMenu={setIsMenuOpen}
          />
        )}

        {screen === 'progress' && (
          <ProgressScreen
            onToggleMenu={setIsMenuOpen}
            progressPercent={progressPercent}
            completedLessons={completedLessons}
            totalLessons={totalLessons}
            answeredQuestions={answeredQuestions}
            totalQuestions={totalQuestions}
          />
        )}

        {screen === 'unit1lesson1' && (
          <LessonScreen
            onNavigate={handleNavigate}
            onToggleMenu={setIsMenuOpen}
            onFinishLesson={handleFinishLesson}
            lessonLabel="Unit 1 · Lesson 1"
            lessonTitle="Food Preferences"
            questions={unit1Lesson1Questions}
            resultKey="unit1lesson1"
          />
        )}

        {screen === 'unit2lesson1' && (
          <LessonScreen
            onNavigate={handleNavigate}
            onToggleMenu={setIsMenuOpen}
            onFinishLesson={handleFinishLesson}
            lessonLabel="Unit 2 · Lesson 1"
            lessonTitle="Daily routine on campus"
            questions={unit2Lesson1Questions}
            resultKey="unit2lesson1"
          />
        )}

        {screen === 'unit2lesson2' && (
          <LessonScreen
            onNavigate={handleNavigate}
            onToggleMenu={setIsMenuOpen}
            onFinishLesson={handleFinishLesson}
            lessonLabel="Unit 2 · Lesson 2"
            lessonTitle="Library study habits"
            questions={unit2Lesson2Questions}
            resultKey="unit2lesson2"
          />
        )}

        {screen === 'unit2lesson3' && (
          <LessonScreen
            onNavigate={handleNavigate}
            onToggleMenu={setIsMenuOpen}
            onFinishLesson={handleFinishLesson}
            lessonLabel="Unit 2 · Lesson 3"
            lessonTitle="Planning the week"
            questions={unit2Lesson3Questions}
            resultKey="unit2lesson3"
          />
        )}

        {screen === 'results' && (
          <ResultsScreen
            onNavigate={handleNavigate}
            finalResult={finalResult}
            onToggleMenu={setIsMenuOpen}
          />
        )}

        {screen === 'ai' && (
          <AIScreen onToggleMenu={setIsMenuOpen} />
         )}

        <button
        className="ai-button"
        onClick={() => handleNavigate('ai')}
        aria-label="Open AI chat"
      >
        AI
      </button>
      

        {isMenuOpen && (
          <div
            className="side-menu-overlay"
            onClick={() => setIsMenuOpen(false)}
          >
            <nav className="side-menu" onClick={(e) => e.stopPropagation()}>
              <h2 className="side-menu-title">Menu</h2>
              <button onClick={() => handleNavigate('home')}>Home</button>
              <button onClick={() => handleNavigate('progress')}>Progress</button>
              <button onClick={() => alert('AI chat bot coming soon')}>
                AI chat bot
              </button>
              <button
                className="side-menu-signout"
                onClick={() => alert('Signed out')}
              >
                Sign out
              </button>
            </nav>
          </div>
        )}
      </div>
    </main>
  )
  
}

export default App
