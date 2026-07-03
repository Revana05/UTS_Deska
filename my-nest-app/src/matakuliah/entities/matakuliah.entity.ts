import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Matakuliah {
  @PrimaryGeneratedColumn()
  kode: string;

  @Column({ unique: true })
  nama: string;

  @Column()
  sks: number;

  @Column()
  semester: string;

  @Column()
  jurusan: string;
}