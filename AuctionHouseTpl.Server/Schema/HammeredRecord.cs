using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace AuctionHouseTpl.Server.Schema;

[Table("HammeredRecord")]
public partial class HammeredRecord
{
    /// <summary>
    /// 拍品編號
    /// </summary>
    [Key]
    [StringLength(4)]
    [Unicode(false)]
    public string LotNo { get; set; } = null!;

    /// <summary>
    /// 拍賣結果: Hammered.落槌; Passed.流標;
    /// </summary>
    [StringLength(10)]
    [Unicode(false)]
    public string BidResult { get; set; } = null!;

    /// <summary>
    /// 得標人編號
    /// </summary>
    [StringLength(4)]
    [Unicode(false)]
    public string? WinnerNo { get; set; }

    /// <summary>
    /// 落槌成交價
    /// </summary>
    [Column(TypeName = "decimal(18, 0)")]
    public decimal? HammerPrice { get; set; }

    /// <summary>
    /// 競價序號: 反查用。
    /// </summary>
    public int? BiddingSn { get; set; }

    [Column(TypeName = "datetime")]
    public DateTime HammerTime { get; set; }

    [ForeignKey("BiddingSn")]
    [InverseProperty("HammeredRecords")]
    public virtual BiddingEvent? BiddingSnNavigation { get; set; }

    [ForeignKey("LotNo")]
    [InverseProperty("HammeredRecord")]
    public virtual Lot LotNoNavigation { get; set; } = null!;

    [ForeignKey("WinnerNo")]
    [InverseProperty("HammeredRecords")]
    public virtual Bidder? WinnerNoNavigation { get; set; }
}
