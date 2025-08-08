import { useEffect, useState } from 'react'
import { useAtom } from 'jotai'
import { Autocomplete, Paper, TextField } from '@mui/material'
import { curLotProfileAtom } from '../../atoms/liveAuctionStatusAtom'
import useAxios from 'axios-hooks'

export default function PickCurLotPanel() {
  const [curProfile, setCurProfile] = useAtom(curLotProfileAtom)
  const [{ data: profileList = [], loading, error }] = useAxios({
    url: '/api/Auction/QryLotProfileList',
    method: 'POST',
  });

  return (
    <Paper sx={{ p: 2 }}>
      <Autocomplete
        disablePortal
        getOptionLabel={c => c.lotTitle}
        options={profileList}
        renderInput={(params) => <TextField {...params} label="現在拍品" placeholder='選擇當前拍品' />}
        value={curProfile}
        onChange={(e, v) => {
          setCurProfile(v)
          //...送訊息到後端再轉傳其他人...未實作!!!
        }}
      />

      {loading && <p>Loading...</p>}

      {error && <p>{error?.message}</p>}
    </Paper>
  )
}