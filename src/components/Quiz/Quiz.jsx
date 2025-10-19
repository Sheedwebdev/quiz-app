import React  from 'react';
import styled from 'styled-components';

  function Quiz() {
    const [answer, setAnswer] = React.useState();
    const [feedback, setFeedback] = React.useState("");
    const id = React.useId();

    const handleAnswer = () => {
      if (answer === 'Sudan') {
        setFeedback("✅ Correct, the answer is Sudan!")
      } else {
        setFeedback("❌ Incorrect, try again.")
      }
    }
     
    

    const ANSWERS = ['Ghana',
      'Nigeria',
      'Senegal',
      'South Africa',
      'Ethiopia',
      'Sudan'
    ]

    return (
      <Form onSubmit={(e) => {
        e.preventDefault();
      }}>
        <Fieldset>
          <Legend>
            African History Quiz
          </Legend>
          <Question>
            Which African Nation has more
            pyramids than Egypt?
          </Question>
          {ANSWERS.map((option) => (
            <Container key={option}>
              <input 
                type='radio'
                id={`${id}-${option}`}
                name='quiz-question'
                value={option}
                checked={option === answer}
                onChange={(e) => (
                  setAnswer(e.target.value)
                )} 
              />
              <Label htmlFor={`${id}-${option}`}>
                {option}
              </Label>
            </Container>
          ))}
          <CheckButton onClick={handleAnswer}>Check Answer</CheckButton>
          {feedback && <Feedback>{feedback}</Feedback>}
        </Fieldset>
      </Form>
    );
  }

  const Feedback = styled.p`
    font-size: 1.25rem;
    font-weight: 450;
    margin-top: 15px;
    color: ${({ children }) => (
      children.includes("Correct") ? "hsl(145, 60%, 35%)" : "hsl(0, 70%, 50%)"
    )};
  `;

  const CheckButton = styled.button`
    background-color: hsl(39deg 100% 50%);
    margin-top: 15px;
    
    &:hover {
      background-color: hsl(0deg 0% 0%);
      color: hsl(0deg 0% 100%);
    }
  `;

  const Question = styled.p`
    font-size: 1.25rem;
    font-weight: 450;
  `;

  const Label = styled.label`
    font-size: 1.25rem;
    font-weight: 450;
  `;

  
 const Legend = styled.legend`
    font-size: 1.5rem;
    font-weight: 600;
  `;

  const Container = styled.div`
    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 10px;
  `;

  const Fieldset = styled.fieldset`
    padding: 40px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    gap: 10pxF
  `;

  const Form = styled.form`
    display: flex;
    padding: 15px;
    gap: 15px;
    height: 550px;
    width: 600px;
    background: hsl(0deg 0% 100%);;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  `;

export default Quiz;