using System;
using System.Collections.Generic;
using AuctionHouseTpl.Server.Schema;
using Microsoft.EntityFrameworkCore;

namespace AuctionHouseTpl.Server.Data;

public partial class AuctionDbContext : DbContext
{
    public AuctionDbContext()
    {
    }

    public AuctionDbContext(DbContextOptions<AuctionDbContext> options)
        : base(options)
    {
    }

    public virtual DbSet<Bidder> Bidders { get; set; }

    public virtual DbSet<BiddingEvent> BiddingEvents { get; set; }

    public virtual DbSet<BiddingOpenLog> BiddingOpenLogs { get; set; }

    public virtual DbSet<HammeredRecord> HammeredRecords { get; set; }

    public virtual DbSet<Lot> Lots { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
#warning To protect potentially sensitive information in your connection string, you should move it out of source code. You can avoid scaffolding the connection string by using the Name= syntax to read it from configuration - see https://go.microsoft.com/fwlink/?linkid=2131148. For more guidance on storing connection strings, see https://go.microsoft.com/fwlink/?LinkId=723263.
        => optionsBuilder.UseSqlServer("Data Source=relynb4;Initial Catalog=AuctionDB;Integrated Security=True;Encrypt=False");

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Bidder>(entity =>
        {
            entity.ToTable("Bidder", tb => tb.HasComment("競標人註冊時聯絡資料"));

            entity.Property(e => e.BidderNo)
                .IsFixedLength()
                .HasComment("競標人編號: 臨時編號");
            entity.Property(e => e.BidderName).HasComment("競標人名稱");
            entity.Property(e => e.EmailAddr).HasComment("電子信箱: 可用於註冊時驗證與寄送競拍資訊。");
            entity.Property(e => e.Enable)
                .IsFixedLength()
                .HasComment("啟用:Y/N");
            entity.Property(e => e.PhoneNum).HasComment("手機號碼: 可用於簡易識別。");
        });

        modelBuilder.Entity<BiddingEvent>(entity =>
        {
            entity.ToTable("BiddingEvent", tb => tb.HasComment("競價訊息"));

            entity.Property(e => e.BidOpenSn).HasComment("開放出價次號: 拍賣官開放出價次號,自動產生");
            entity.Property(e => e.BidPrice).HasComment("出價金額");
            entity.Property(e => e.BidTimestamp).HasComment("出價時間");
            entity.Property(e => e.BidderNo).IsFixedLength();
            entity.Property(e => e.IsValid)
                .IsFixedLength()
                .HasComment("有效否:Y/N");
            entity.Property(e => e.LotNo).IsFixedLength();

            entity.HasOne(d => d.BidderNoNavigation).WithMany(p => p.BiddingEvents)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_BiddingEvent_Bidder");

            entity.HasOne(d => d.LotNoNavigation).WithMany(p => p.BiddingEvents)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_BiddingEvent_Lot");
        });

        modelBuilder.Entity<BiddingOpenLog>(entity =>
        {
            entity.HasKey(e => e.OpenNo).HasName("PK_BiddingOpen");

            entity.ToTable("BiddingOpenLog", tb => tb.HasComment("拍賣官競價開啟過程紀錄"));

            entity.Property(e => e.OpenNo).ValueGeneratedNever();
            entity.Property(e => e.LotNo)
                .IsFixedLength()
                .HasComment("拍品編號");
        });

        modelBuilder.Entity<HammeredRecord>(entity =>
        {
            entity.Property(e => e.LotNo)
                .IsFixedLength()
                .HasComment("拍品編號");
            entity.Property(e => e.BidResult).HasComment("拍賣結果: Hammered.落槌; Passed.流標;");
            entity.Property(e => e.BiddingSsn).HasComment("競價序號: 反查用。");
            entity.Property(e => e.HammerPrice).HasComment("落槌成交價");
            entity.Property(e => e.WinnerNo)
                .IsFixedLength()
                .HasComment("得標人編號");

            entity.HasOne(d => d.BiddingSsnNavigation).WithMany(p => p.HammeredRecords).HasConstraintName("FK_HammeredRecord_BiddingEvent");

            entity.HasOne(d => d.LotNoNavigation).WithOne(p => p.HammeredRecord)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_HammeredRecord_Lot");

            entity.HasOne(d => d.WinnerNoNavigation).WithMany(p => p.HammeredRecords).HasConstraintName("FK_HammeredRecord_Bidder");
        });

        modelBuilder.Entity<Lot>(entity =>
        {
            entity.ToTable("Lot", tb => tb.HasComment("拍賣品註冊"));

            entity.Property(e => e.LotNo)
                .IsFixedLength()
                .HasComment("拍品編號:L000");
            entity.Property(e => e.Catalog).HasComment("圖錄: url");
            entity.Property(e => e.HighEstimate).HasComment("估價高值:(專家預估的拍品價格區間)");
            entity.Property(e => e.LotDesc).HasComment("拍品描述");
            entity.Property(e => e.LowEstimate).HasComment("估價低值:(專家預估的拍品價格區間)");
            entity.Property(e => e.ReservePrice).HasComment("保留價");
            entity.Property(e => e.StartPrice).HasComment("起拍價");
            entity.Property(e => e.Status).HasComment("拍品狀態: Disable.停用; Drafting.編輯; Checked.確定;");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
