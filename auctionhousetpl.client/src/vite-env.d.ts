/// <reference types="vite/client" />

interface ILabelCode {
  label: string
  code: string
}

interface IBidder {
  bidderNo: string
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
  lotNo: string
  lotTitle: string
}

/**
 * 拍品資訊
 */
interface ILot {
  lotNo: string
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
  curLotNo: string
  curBidPrice: number
  bidIncrement: number 
  isLocked: boolean
  isBidOpen: boolean
  bidOpenSn: number
  thisBidOpenTime?: string
  thisBidCloseTime?: string
}
