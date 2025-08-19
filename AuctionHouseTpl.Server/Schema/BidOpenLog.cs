using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace AuctionHouseTpl.Server.Schema;

/// <summary>
/// 拍賣官競價開啟過程紀錄
/// </summary>
[Table("BidOpenLog")]
public partial class BidOpenLog
{
    [Key]
    public int BidOpenSn { get; set; }

    /// <summary>
    /// 拍品編號
    /// </summary>
    [StringLength(4)]
    [Unicode(false)]
    public string LotNo { get; set; } = null!;

    /// <summary>
    /// 操作分類
    /// </summary>
    [StringLength(20)]
    public string Action { get; set; } = null!;

    /// <summary>
    /// 操作簡述
    /// </summary>
    [StringLength(500)]
    public string ActionDesc { get; set; } = null!;

    /// <summary>
    /// 參教:JSON
    /// </summary>
    public string? Args { get; set; }

    /// <summary>
    /// 紀錄系統時間
    /// </summary>
    [Column(TypeName = "datetime")]
    public DateTime LogDtm { get; set; }
}
