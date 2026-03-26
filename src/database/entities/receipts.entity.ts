import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('receipts')
export class Receipt {
  @PrimaryGeneratedColumn('uuid')
  receiptId: string;

  @Column({ type: 'timestamp' })
  issuedAt: Date;

  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'real' })
  price: number;
}
