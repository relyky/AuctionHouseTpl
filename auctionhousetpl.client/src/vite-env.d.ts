/// <reference types="vite/client" />

interface ILabelCode {
  label: string
  code: string
}

interface IBidder {
  bidderNum: string
  bidderName: string
  emailAddr: string
  phoneNum: string
  enable: string
}

type IAccountState = IBidder

/**
 * 拍品資訊 profile
 */
interface ILotProfile {
  lotNum: string
  lotTitle: string
}

/**
 * 拍品資訊
 */
interface ILot {
  lotNum: string
  lotTitle: string
  lotDesc: string
  catalog: string
  highEstimate: number
  lowEstimate: number
  reservePrice: number
  startPrice: number
  status: string
}

interface ILiveAuctionStatus {
  /**
   * 系統版次。這個欄位是用來判斷是否有更新
   */
  rowversion: number
  curLotNnm: string
  curBidPrice: number
  bidIncrement: number 
  thisBidOpenTime?: string
  thisBidCloseTime?: string
}
