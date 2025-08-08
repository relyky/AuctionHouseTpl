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
    public string LotNum { get; set; } = null!;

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
    public string? WinnerNum { get; set; }

    /// <summary>
    /// 落槌成交價
    /// </summary>
    [Column(TypeName = "decimal(18, 0)")]
    public decimal? HammerPrice { get; set; }

    /// <summary>
    /// 競價序號: 反查用。
    /// </summary>
    [Column("BiddingSSN")]
    public int? BiddingSsn { get; set; }

    [Column(TypeName = "datetime")]
    public DateTime HammerTime { get; set; }

    [ForeignKey("BiddingSsn")]
    [InverseProperty("HammeredRecords")]
    public virtual BiddingEvent? BiddingSsnNavigation { get; set; }

    [ForeignKey("LotNum")]
    [InverseProperty("HammeredRecord")]
    public virtual Lot LotNumNavigation { get; set; } = null!;

    [ForeignKey("WinnerNum")]
    [InverseProperty("HammeredRecords")]
    public virtual Bidder? WinnerNumNavigation { get; set; }
}
