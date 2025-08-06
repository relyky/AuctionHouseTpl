import { useEffect, useState } from 'react';
import { useAtomValue } from 'jotai';
import { Button, Container, Divider, LinearProgress, Typography } from '@mui/material';
import { counterAtom } from '../../atoms/metaAtom';
import { delayPromise } from '../../tools/utils';
import TableWidget from './TableWidget';
import axios from 'axios';
import Swal from 'sweetalert2';

export default function Demo01_AppForm() {
  const counterValue = useAtomValue(counterAtom)
  const [forecasts, setForecasts] = useState<IForecast[]>([]);
  const [f_loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    qryDataList();
  }, []);

  return (
    <Container>
      <Typography variant='h3'>counterAtom: {counterValue}</Typography>

      <Divider />

      <Typography variant='h3'>Weather forecast</Typography>
      <Button onClick={qryDataList} disabled={f_loading}>刷新天氣預報</Button>
      {f_loading && <LinearProgress color='info' />}

      <TableWidget forecasts={forecasts} />
    </Container>
  );

  async function qryDataList() {
    try {
      setLoading(true)
      const response = await axios.post<IForecast[]>('/api/WeatherForecast/QryDataList')
      await delayPromise(800);
      setForecasts(response.data);
    }
    catch (err) {
      if (err instanceof Error)
        Swal.fire('出現錯誤', err.message, 'error')
      else
        throw err;
    }
    finally {
      setLoading(false)
    }
  }
}
