using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace AuctionHouseTpl.Server.Schema;

/// <summary>
/// 競價訊息
/// </summary>
[Table("BiddingEvent")]
public partial class BiddingEvent
{
    [Key]
    [Column("SSN")]
    public int Ssn { get; set; }

    [StringLength(4)]
    [Unicode(false)]
    public string LotNum { get; set; } = null!;

    [StringLength(4)]
    [Unicode(false)]
    public string BidderNum { get; set; } = null!;

    /// <summary>
    /// 出價金額
    /// </summary>
    [Column(TypeName = "decimal(18, 0)")]
    public decimal BidPrice { get; set; }

    /// <summary>
    /// 有效否:Y/N
    /// </summary>
    [StringLength(1)]
    [Unicode(false)]
    public string IsValid { get; set; } = null!;

    /// <summary>
    /// 開放出價次號: 拍賣官開放出價次號,自動產生
    /// </summary>
    [Column("BidOpenSN")]
    public int BidOpenSn { get; set; }

    /// <summary>
    /// 出價時間
    /// </summary>
    [Column(TypeName = "datetime")]
    public DateTime BidTimestamp { get; set; }

    [ForeignKey("BidderNum")]
    [InverseProperty("BiddingEvents")]
    public virtual Bidder BidderNumNavigation { get; set; } = null!;

    [InverseProperty("BiddingSsnNavigation")]
    public virtual ICollection<HammeredRecord> HammeredRecords { get; set; } = new List<HammeredRecord>();

    [ForeignKey("LotNum")]
    [InverseProperty("BiddingEvents")]
    public virtual Lot LotNumNavigation { get; set; } = null!;
}
