import { useEffect, useState } from 'react'
import { useAtom } from 'jotai'
import { Autocomplete, Paper, Skeleton, TextField } from '@mui/material'
//import { curLotProfileAtom } from '../../atoms/liveAuctionStatusAtom'
import useAxios from 'axios-hooks'
import axios from 'axios'

export default function PickCurLotPanel(props: {
  liveSt?: ILiveAuctionStatus
}) {
  //const [curProfile, setCurProfile] = useAtom(curLotProfileAtom)
  const [curProfile, setCurProfile] = useState<ILotProfile | null>(null)
  const [{ data: profileList = [], loading, error }] = useAxios({
    url: '/api/Auction/QryLotProfileList',
    method: 'POST',
  });

  if (loading) {
    return <Skeleton variant="rectangular" width="100%" height={56} />
  }

  return (
    <Paper sx={{ p: 2 }}>
      <Autocomplete
        disablePortal
        getOptionLabel={c => c.lotTitle}
        options={profileList}
        renderInput={(params) => <TextField {...params} label="現在拍品" placeholder='選擇當前拍品' />}
        disabled={props.liveSt?.isLocked}
        value={curProfile}
        onChange={async (e, v) => {
          setCurProfile(v)
          if (v) {
            // 有選到拍品才送出去。
            await axios.post(`/api/Auction/SelectLotForBidding/${v?.lotNo}`)
          }
        }}
      />

      {error && <p>{error?.message}</p>}
    </Paper>
  )
}