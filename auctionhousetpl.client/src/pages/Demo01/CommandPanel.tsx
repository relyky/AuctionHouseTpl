import type { FC } from 'react'
import { useCallback, useState } from 'react'
import { Box, Paper, Typography, Button } from '@mui/material';
import GrowTransition from '@mui/material/Grow';

type SetStepFunc = React.Dispatch<React.SetStateAction<string>>

export default function CommandPanel() {
  const [step, setStep] = useState<string>('Step1');

  return (
    <Box mb={2}>
      {step === 'Step1' && <Step1Widget setStep={setStep} />}
      {step === 'Step2' && <Step2Widget setStep={setStep} />}
      {step === 'Step3' && <Step3Widget setStep={setStep} />}
    </Box>
  )
}

//--- 以下為輔助元件 ---
const Step1Widget: FC<{
  setStep: SetStepFunc,
}> = ({ setStep }) => (
  <GrowTransition in>
    <Paper sx={{ p: 1 }}>
      <Typography variant='subtitle2' color='textSecondary'>Step 1</Typography>
      <Button onClick={() => setStep('Step2')}>Next</Button>
    </Paper>
  </GrowTransition>
)

const Step2Widget: FC<{
  setStep: SetStepFunc,
}> = ({ setStep }) => (
  <GrowTransition in>
    <Paper sx={{ p: 1 }}>
      <Typography variant='subtitle2' color='textSecondary'>Step 2</Typography>
      <Button onClick={() => setStep('Step1')}>Prev</Button>
      <Button onClick={() => setStep('Step3')}>Next</Button>
    </Paper>
  </GrowTransition>
)

const Step3Widget: FC<{
  setStep: SetStepFunc,
}> = ({ setStep }) => (
  <GrowTransition in>
    <Paper sx={{ p: 1 }}>
      <Typography variant='subtitle2' color='textSecondary'>Step 3</Typography>
      <Button onClick={() => setStep('Step1')}>下一輪</Button>
    </Paper>
  </GrowTransition>
)
