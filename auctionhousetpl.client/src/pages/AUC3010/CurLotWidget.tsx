import { Box, Card, CardContent, CardMedia, Table, TableBody, TableCell, TableRow, Typography } from '@mui/material';
import useAxios from 'axios-hooks';

/**
 * 現在拍品資訊
 */
export default function CurLotWidget(props: {
  lotNum: string;
}) {
  const [{ data: lot, loading, error }] = useAxios<ILot>({
    url: `/api/Auction/GetLot/${props.lotNum}`,
    method: 'POST',
  });

  return (
    <Card sx={{ display: 'flex' }}>
      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
        <CardContent sx={{ flex: '1 0 auto' }}>
          <Typography variant="h5">
            {lot?.lotNum} {lot?.lotTitle}
          </Typography>
          <Box typography='body2' color='text.secondary'>
            {lot?.lotDesc}
          </Box>
          <Table size='small'>
            <TableBody>
              <TableRow>
                <TableCell>highEstimate</TableCell>
                <TableCell>{lot?.highEstimate}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>lowEstimate</TableCell>
                <TableCell>{lot?.lowEstimate}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>reservePrice</TableCell>
                <TableCell>{lot?.reservePrice}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>startPrice</TableCell>
                <TableCell>{lot?.startPrice}</TableCell>
              </TableRow>
              {/* <TableRow>
                <TableCell>status</TableCell>
                <TableCell>{lot?.status}</TableCell>
              </TableRow> */}
            </TableBody>
          </Table>

          {loading && <p>Loading...</p>}
          {error && <p>{error?.message}</p>}
        </CardContent>
      </Box>
      <CardMedia
        component="img"
        sx={{ width: 151 }}
        image={lot?.catalog}
        alt={lot?.lotTitle}
      />
    </Card>
  )
}