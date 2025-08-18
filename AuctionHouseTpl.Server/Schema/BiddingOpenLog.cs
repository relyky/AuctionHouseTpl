using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace AuctionHouseTpl.Server.Schema;

/// <summary>
/// 拍賣官競價開啟過程紀錄
/// </summary>
[Table("BiddingOpenLog")]
public partial class BiddingOpenLog
{
    [Key]
    public int OpenNo { get; set; }

    /// <summary>
    /// 拍品編號
    /// </summary>
    [StringLength(4)]
    [Unicode(false)]
    public string LotNo { get; set; } = null!;

    [StringLength(20)]
    public string Action { get; set; } = null!;

    [StringLength(200)]
    public string ActionDesc { get; set; } = null!;
}
