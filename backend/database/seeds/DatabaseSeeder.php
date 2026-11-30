<?php

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $this->call(DeviceCorrectionSeeder::class);
        $this->call(MeasurementSeeder::class);
        $this->call(TanenArabicSeeder::class);
        $this->call(DashboardPermissionSeeder::class);
    }
}
