import { Box, Card, CardContent, CardMedia, Paper, Skeleton, Table, TableBody, TableCell, TableRow, Typography } from '@mui/material';
import useAxios from 'axios-hooks';
import StyledLockBadge from '../AUC3010/StyledLockBadge';

export default function CurLotPanel(props: {
  liveSt?: ILiveAuctionStatus
}) {
  //const curProfile = useAtomValue(curLotProfileAtom)

  if (!props.liveSt) {
    return (
      <Paper sx={{ p: 2 }}>
        <Skeleton variant="circular" width={40} height={40} />
        <Skeleton variant="rectangular" width={210} height={60} sx={{ my: 1 }} />
        <Skeleton variant="rounded" width={210} height={60} />
      </Paper>
    );
  }

  return (
    <StyledLockBadge isLocked={props.liveSt.isLocked}>
      <CurLotWidget liveSt={props.liveSt} />
    </StyledLockBadge>
  )
}

//-----------------------------------------------------------------------------
/**
 * 現在拍品資訊
 */
function CurLotWidget(props: {
  liveSt: ILiveAuctionStatus
}) {
  const [{ data: lot, loading, error }] = useAxios<ILot>({
    url: `/api/Auction/GetLot/${props.liveSt.curLotNo}`,
    method: 'POST',
  });

  return (
    <Card sx={{ display: 'flex', width: '100%' }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <CardContent sx={{ flex: '1 0 auto' }}>
          <Typography variant="h5">
            {lot?.lotNo} {lot?.lotTitle}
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
