import { useEffect, useState } from 'react'
import { Autocomplete, Box, Card, CardContent, CardMedia, IconButton, Paper, Skeleton, Table, TableBody, TableCell, TableRow, TextField, Typography } from '@mui/material'
import { useAtomValue } from 'jotai';
import { curLotProfileAtom } from '../../atoms/liveAuctionStatusAtom';
import useAxios from 'axios-hooks'

export default function CurLotPanel() {
  const curProfile = useAtomValue(curLotProfileAtom)

  if (!curProfile) {
    return (
      <Paper sx={{ p: 2 }}>
        <Skeleton variant="circular" width={40} height={40} />
        <Skeleton variant="rectangular" width={210} height={60} sx={{ my: 1 }} />
        <Skeleton variant="rounded" width={210} height={60} />
      </Paper>
    );
  }

  return (
    <CurLotWidget profile={curProfile} />
  )
}

//-----------------------------------------------------------------------------
/**
 * 現在拍品資訊
 */
function CurLotWidget(props: {
  profile: ILotProfile;
}) {
  const [{ data: lot, loading, error }] = useAxios<ILot>({
    url: `/api/Auction/GetLot/${props.profile.lotNum}`,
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
