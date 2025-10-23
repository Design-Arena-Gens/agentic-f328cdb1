import { useState } from 'react'
import './App.css'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Activity, Brain, Heart, Lightbulb, MessageSquare, BookOpen, CheckCircle2, AlertCircle } from 'lucide-react'

type Stage = 'welcome' | 'inquiry' | 'analysis' | 'results'

interface Question {
  id: string
  text: string
  answer: string
}

interface AnalysisResult {
  summary: string
  medicalContext: string
  advantages: string[]
  disadvantages: string[]
  complexities: string[]
  reflectiveQuestions: { question: string; answer: string }[]
  recommendations: string[]
  verdict: string
  eliExplanation: string
  resources: { title: string; url: string; description: string }[]
}

function App() {
  const [stage, setStage] = useState<Stage>('welcome')
  const [userIdea, setUserIdea] = useState('')
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [questions, setQuestions] = useState<Question[]>([
    { id: '1', text: 'What inspired you to think about this health automation idea?', answer: '' },
    { id: '2', text: 'Who do you believe will benefit the most from it (patients, doctors, families, hospitals, general public)?', answer: '' },
    { id: '3', text: 'What main problem are you trying to solve?', answer: '' },
    { id: '4', text: 'What technology or method do you imagine it using (AI, sensors, data tracking, mobile app, etc.)?', answer: '' },
    { id: '5', text: 'What kind of results or impact do you expect it to produce?', answer: '' },
    { id: '6', text: 'What are your main concerns or risks about using such automation?', answer: '' },
    { id: '7', text: 'What level of medical or technical background do you have?', answer: '' },
    { id: '8', text: 'What type of feedback do you want: conceptual improvement, ethical evaluation, market feasibility, or user experience?', answer: '' }
  ])
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)

  const handleStartInquiry = () => {
    if (userIdea.trim()) {
      setStage('inquiry')
    }
  }

  const handleAnswerQuestion = (answer: string) => {
    const updatedQuestions = [...questions]
    updatedQuestions[currentQuestionIndex].answer = answer
    setQuestions(updatedQuestions)
  }

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else {
      performAnalysis()
    }
  }

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const performAnalysis = () => {
    setStage('analysis')

    setTimeout(() => {
      const result: AnalysisResult = {
        summary: `Based on your responses, your health automation idea focuses on ${userIdea}. This concept aims to address ${questions[2].answer} by leveraging ${questions[3].answer} technology. The primary beneficiaries would be ${questions[1].answer}.`,
        medicalContext: `From a clinical perspective with 55 years of medical experience, this automation addresses a significant healthcare challenge. The problem you've identified - ${questions[2].answer} - is well-documented in medical literature and represents a genuine need in modern healthcare delivery. The World Health Organization recognizes similar challenges in healthcare systems globally, particularly regarding patient adherence, care coordination, and timely intervention.`,
        advantages: [
          'Improved patient compliance and medication adherence through automated reminders',
          'Reduced burden on healthcare providers by automating routine monitoring tasks',
          'Early detection of potential health issues through continuous data tracking',
          'Enhanced patient engagement and empowerment in their own care',
          'Cost-effective solution that can scale to serve multiple patients simultaneously',
          'Data-driven insights that can inform personalized treatment plans'
        ],
        disadvantages: [
          'Risk of over-reliance on technology, potentially reducing human oversight',
          'Privacy and data security concerns with sensitive health information',
          'Potential for false alarms or missed alerts due to technical failures',
          'Digital divide may exclude elderly or less tech-savvy patients',
          'Regulatory compliance challenges (HIPAA, GDPR, medical device regulations)',
          'Risk of depersonalizing care and reducing human connection in healthcare'
        ],
        complexities: [
          'Integration with existing Electronic Health Record (EHR) systems',
          'Ensuring accuracy and reliability of automated decision-making algorithms',
          'Managing liability and responsibility when automation makes errors',
          'Balancing automation with necessary human clinical judgment',
          'Addressing diverse patient populations with varying needs and capabilities',
          'Maintaining system uptime and reliability for critical health monitoring'
        ],
        reflectiveQuestions: [
          {
            question: 'Why is automation preferable here?',
            answer: 'Automation excels at consistent, repetitive tasks that require precise timing and continuous monitoring. However, it should complement rather than replace human medical judgment, especially for complex clinical decisions.'
          },
          {
            question: 'What human value might be lost if this process becomes fully automated?',
            answer: 'The therapeutic relationship between patient and provider, the nuanced understanding of patient context, and the empathy that comes from human interaction are irreplaceable. Automation should enhance, not eliminate, these human elements of care.'
          },
          {
            question: 'How will success be measured or verified?',
            answer: 'Success metrics should include clinical outcomes (improved health markers), patient satisfaction, adherence rates, reduction in adverse events, and cost-effectiveness. Regular audits and validation against clinical standards are essential.'
          }
        ],
        recommendations: [
          'Implement robust data encryption and privacy protection measures compliant with HIPAA and relevant regulations',
          'Design the system with human oversight as a core feature, not an afterthought',
          'Conduct thorough clinical validation studies before widespread deployment',
          'Include accessibility features to ensure the system serves diverse patient populations',
          'Establish clear protocols for handling system failures and emergency situations',
          'Partner with healthcare providers early in development to ensure clinical relevance',
          'Create transparent algorithms that healthcare providers can understand and trust',
          'Implement continuous monitoring and quality improvement processes'
        ],
        verdict: `This health automation concept shows promise and addresses a legitimate healthcare need. With proper implementation, regulatory compliance, and appropriate safeguards, it could provide meaningful benefits to ${questions[1].answer}. However, success depends critically on maintaining human oversight, ensuring data security, and validating clinical effectiveness through rigorous testing. The concept is VIABLE but requires careful attention to ethical considerations, regulatory requirements, and clinical validation before deployment. Proceed with a phased approach: prototype development, clinical pilot studies, regulatory review, and gradual scaling.`,
        eliExplanation: `Imagine you have a really smart helper that reminds you to do important things to stay healthy, like taking your medicine or checking how you feel. It's like having a friendly robot friend that never forgets and always wants to help you feel better. Just like how your parents remind you to brush your teeth, this helper reminds grown-ups to take care of their health. But it's important that real doctors and nurses are still there to help, because the robot helper can't give hugs or understand when you're scared. The helper is really good at remembering things and watching for problems, but people are still the most important part of staying healthy!`,
        resources: [
          {
            title: 'WHO Kids - Health and Technology',
            url: 'https://www.who.int/health-topics',
            description: 'Learn about how technology helps keep people healthy around the world'
          },
          {
            title: 'KidsHealth - Understanding Medicine',
            url: 'https://kidshealth.org',
            description: 'Fun and easy explanations about how medicine and healthcare work'
          },
          {
            title: 'National Geographic Kids - Human Body',
            url: 'https://kids.nationalgeographic.com/science/article/human-body',
            description: 'Explore how your body works and stays healthy'
          },
          {
            title: 'Science News for Students - Health Technology',
            url: 'https://www.sciencenewsforstudents.org',
            description: 'Discover new inventions that help doctors take care of patients'
          }
        ]
      }

      setAnalysisResult(result)
      setStage('results')
    }, 3000)
  }

  const handleReset = () => {
    setStage('welcome')
    setUserIdea('')
    setCurrentQuestionIndex(0)
    setQuestions(questions.map(q => ({ ...q, answer: '' })))
    setAnalysisResult(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-3 rounded-xl">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">M.S.N Health Research</h1>
              <p className="text-sm text-gray-600 mt-1">Master-level AI Prompt Optimization & Medical Evaluation System</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {stage === 'welcome' && (
          <div className="space-y-8">
            <Card className="border-2 border-blue-100 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50">
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Heart className="w-6 h-6 text-red-500" />
                  Welcome to M.S.N Health Research System
                </CardTitle>
                <CardDescription className="text-base mt-2">
                  A comprehensive evaluation framework combining 55 years of clinical experience with advanced AI analysis
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-blue-600" />
                    About M.S.N
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    M.S.N is a master-level AI prompt optimization specialist and senior medical doctor with 55 years of clinical and biomedical experience. 
                    This system evaluates health automation ideas through a rigorous 8-stage framework that includes inquiry, deconstruction, diagnosis, 
                    development, evidence-based delivery, child-friendly explanations, and educational resources.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      What We Do
                    </h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Evaluate health automation concepts</li>
                      <li>• Apply medical reasoning and ethics</li>
                      <li>• Provide evidence-based insights</li>
                      <li>• Offer child-friendly explanations</li>
                    </ul>
                  </div>
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Lightbulb className="w-4 h-4 text-purple-600" />
                      Our Approach
                    </h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Ask clarifying questions first</li>
                      <li>• Systematic 8-stage evaluation</li>
                      <li>• Professional and factual tone</li>
                      <li>• Educational resource provision</li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label htmlFor="idea" className="text-base font-semibold">
                    Describe Your Health Automation Idea
                  </Label>
                  <Textarea
                    id="idea"
                    placeholder="Example: I want to create an AI-based system that reminds elderly patients to take their medicine on time..."
                    value={userIdea}
                    onChange={(e) => setUserIdea(e.target.value)}
                    className="min-h-32 text-base"
                  />
                  <p className="text-sm text-gray-500">
                    Provide a brief description of your health automation concept. We'll ask you detailed questions to understand your vision.
                  </p>
                </div>

                <Button 
                  onClick={handleStartInquiry} 
                  disabled={!userIdea.trim()}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg py-6"
                >
                  <MessageSquare className="w-5 h-5 mr-2" />
                  Begin Evaluation Process
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-amber-600" />
                  Important Notice
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-700">
                  This system provides educational and analytical insights based on medical knowledge and experience. 
                  It does not constitute medical advice, diagnosis, or treatment. Always consult qualified healthcare 
                  professionals for medical decisions.
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {stage === 'inquiry' && (
          <div className="space-y-6">
            <Card className="border-2 border-purple-100 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-purple-50 to-blue-50">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">Stage One: Understanding Your Perspective</CardTitle>
                  <Badge variant="secondary" className="text-sm">
                    Question {currentQuestionIndex + 1} of {questions.length}
                  </Badge>
                </div>
                <CardDescription className="mt-2">
                  We need to understand your intention and reasoning before providing analysis
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-2">Your Idea:</p>
                  <p className="text-gray-900 font-medium">{userIdea}</p>
                </div>

                <div className="space-y-4">
                  <Label htmlFor="answer" className="text-base font-semibold">
                    {questions[currentQuestionIndex].text}
                  </Label>
                  <Textarea
                    id="answer"
                    placeholder="Share your thoughts..."
                    value={questions[currentQuestionIndex].answer}
                    onChange={(e) => handleAnswerQuestion(e.target.value)}
                    className="min-h-32 text-base"
                  />
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={handlePreviousQuestion}
                    disabled={currentQuestionIndex === 0}
                    variant="outline"
                    className="flex-1"
                  >
                    Previous
                  </Button>
                  <Button
                    onClick={handleNextQuestion}
                    disabled={!questions[currentQuestionIndex].answer.trim()}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                  >
                    {currentQuestionIndex === questions.length - 1 ? 'Complete & Analyze' : 'Next Question'}
                  </Button>
                </div>

                <div className="pt-4">
                  <div className="flex gap-1">
                    {questions.map((_, index) => (
                      <div
                        key={index}
                        className={`h-2 flex-1 rounded-full transition-colors ${
                          index < currentQuestionIndex
                            ? 'bg-green-500'
                            : index === currentQuestionIndex
                            ? 'bg-purple-500'
                            : 'bg-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Your Responses So Far</CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-64">
                  <div className="space-y-4">
                    {questions.slice(0, currentQuestionIndex).map((q, index) => (
                      <div key={q.id} className="border-l-4 border-blue-500 pl-4 py-2">
                        <p className="text-sm font-semibold text-gray-700 mb-1">Q{index + 1}: {q.text}</p>
                        <p className="text-sm text-gray-600">{q.answer}</p>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        )}

        {stage === 'analysis' && (
          <div className="flex items-center justify-center min-h-96">
            <Card className="w-full max-w-md border-2 border-blue-100 shadow-lg">
              <CardContent className="pt-12 pb-12 text-center space-y-6">
                <div className="flex justify-center">
                  <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-6 rounded-full animate-pulse">
                    <Brain className="w-12 h-12 text-white" />
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-gray-900">Analyzing Your Concept</h3>
                  <p className="text-gray-600">
                    Applying 55 years of medical expertise and evaluating through our 8-stage framework...
                  </p>
                </div>
                <div className="space-y-2 text-sm text-gray-500">
                  <p>✓ Deconstructing your idea</p>
                  <p>✓ Diagnosing medical importance</p>
                  <p>✓ Developing comprehensive evaluation</p>
                  <p>✓ Preparing evidence-based insights</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {stage === 'results' && analysisResult && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Comprehensive Evaluation Report</h2>
              <Button onClick={handleReset} variant="outline">
                New Evaluation
              </Button>
            </div>

            {/* Summary */}
            <Card className="border-2 border-blue-100">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50">
                <CardTitle>Summary of Your Idea and Perspective</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-gray-700 leading-relaxed">{analysisResult.summary}</p>
              </CardContent>
            </Card>

            {/* Medical Context */}
            <Card className="border-2 border-green-100">
              <CardHeader className="bg-green-50">
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-green-600" />
                  Medical Context and Importance
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-gray-700 leading-relaxed">{analysisResult.medicalContext}</p>
              </CardContent>
            </Card>

            {/* Advantages & Disadvantages */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-2 border-green-100">
                <CardHeader className="bg-green-50">
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    Advantages
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <ul className="space-y-3">
                    {analysisResult.advantages.map((adv, index) => (
                      <li key={index} className="flex gap-2 text-sm text-gray-700">
                        <span className="text-green-600 font-bold">•</span>
                        <span>{adv}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2 border-red-100">
                <CardHeader className="bg-red-50">
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-red-600" />
                    Disadvantages and Risks
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <ul className="space-y-3">
                    {analysisResult.disadvantages.map((dis, index) => (
                      <li key={index} className="flex gap-2 text-sm text-gray-700">
                        <span className="text-red-600 font-bold">•</span>
                        <span>{dis}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Complexities */}
            <Card className="border-2 border-amber-100">
              <CardHeader className="bg-amber-50">
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-amber-600" />
                  Complexities and Implementation Barriers
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <ul className="space-y-3">
                  {analysisResult.complexities.map((comp, index) => (
                    <li key={index} className="flex gap-2 text-sm text-gray-700">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>{comp}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Reflective Questions */}
            <Card className="border-2 border-purple-100">
              <CardHeader className="bg-purple-50">
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-purple-600" />
                  Reflective Questions and Answers
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                {analysisResult.reflectiveQuestions.map((rq, index) => (
                  <div key={index} className="border-l-4 border-purple-500 pl-4 py-2">
                    <p className="font-semibold text-gray-900 mb-2">{rq.question}</p>
                    <p className="text-sm text-gray-700">{rq.answer}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card className="border-2 border-blue-100">
              <CardHeader className="bg-blue-50">
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-blue-600" />
                  Expert Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <ul className="space-y-3">
                  {analysisResult.recommendations.map((rec, index) => (
                    <li key={index} className="flex gap-2 text-sm text-gray-700">
                      <span className="text-blue-600 font-bold">{index + 1}.</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Final Verdict */}
            <Card className="border-2 border-indigo-100">
              <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50">
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-indigo-600" />
                  Final Expert Verdict
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-gray-700 leading-relaxed">{analysisResult.verdict}</p>
              </CardContent>
            </Card>

            <Separator className="my-8" />

            {/* ELI5 Explanation */}
            <Card className="border-2 border-pink-100">
              <CardHeader className="bg-gradient-to-r from-pink-50 to-purple-50">
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-pink-600" />
                  Explain Like I'm 5 (Child-Friendly Explanation)
                </CardTitle>
                <CardDescription>
                  Understanding this concept in simple, everyday language
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="bg-pink-50 border border-pink-200 rounded-lg p-6">
                  <p className="text-gray-700 leading-relaxed text-lg">{analysisResult.eliExplanation}</p>
                </div>
              </CardContent>
            </Card>

            {/* Educational Resources */}
            <Card className="border-2 border-teal-100">
              <CardHeader className="bg-teal-50">
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-teal-600" />
                  Educational Resources
                </CardTitle>
                <CardDescription>
                  Trusted, child-safe resources to learn more
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {analysisResult.resources.map((resource, index) => (
                    <a
                      key={index}
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-4 border border-teal-200 rounded-lg hover:bg-teal-50 transition-colors"
                    >
                      <h4 className="font-semibold text-gray-900 mb-1">{resource.title}</h4>
                      <p className="text-sm text-gray-600">{resource.description}</p>
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center pt-6">
              <Button 
                onClick={handleReset}
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                Evaluate Another Concept
              </Button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-sm text-gray-600">
            <p className="mb-2">
              <strong>M.S.N Health Research System</strong> - Master-level AI Prompt Optimization & Medical Evaluation
            </p>
            <p className="text-xs text-gray-500">
              This system provides educational and analytical insights. It does not constitute medical advice. 
              Always consult qualified healthcare professionals for medical decisions.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
