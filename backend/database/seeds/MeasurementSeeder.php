<?php

use Illuminate\Database\Seeder;
use App\Measurement;
use App\PhysicalQuantity;

class MeasurementSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */

    protected $valid_sensors = [
            't'         => 'temperature',
            'h'         => 'humidity',
            'h_i'       => 'humidity_inside',
            'p'         => 'air_pressure',
            'w'         => 'weight_sum',
            'l'         => 'light',
            'bv'        => 'bat_volt',
            'w_v'       => 'weight_combined_kg',
            'w_fl'      => 'weight_front_left',
            'w_fr'      => 'weight_front_right',
            'w_bl'      => 'weight_back_left',
            'w_br'      => 'weight_back_right',
            's_fan_4'   => 'sound_fanning_4days',
            's_fan_6'   => 'sound_fanning_6days',
            's_fan_9'   => 'sound_fanning_9days',
            's_fly_a'   => 'sound_flying_adult',
            's_tot'     => 'sound_total',
            't_i'       => 'temp_inside',
            't_0'       => 'temp_0',
            't_1'       => 'temp_1',
            'bc_i'      => 'bee_count_in',
            'bc_o'      => 'bee_count_out',
            'weight_kg_noOutlier' => 'weight_kg_noOutlier',
            'weight_kg' => 'weight_kg',
            'weight_kg_corrected' => 'weight_kg_corrected',
            'net_weight_kg'       => 'net_weight_kg',
            'mean_net_weight_kg'  => 'mean_net_weight_kg',
            'mean_weight_kg'      => 'mean_weight_kg',
            'rssi'      => 'rssi',
            'snr'       => 'snr',
            'lat'       => 'lat',
            'lon'       => 'lon',
            's_bin098_146Hz' => '098_146Hz',
            's_bin146_195Hz' => '146_195Hz',
            's_bin195_244Hz' => '195_244Hz',
            's_bin244_293Hz' => '244_293Hz',
            's_bin293_342Hz' => '293_342Hz',
            's_bin342_391Hz' => '342_391Hz',
            's_bin391_439Hz' => '391_439Hz',
            's_bin439_488Hz' => '439_488Hz',
            's_bin488_537Hz' => '488_537Hz',
            's_bin537_586Hz' => '537_586Hz',    
            'calibrating_weight' => 'calibrating_weight',
            'w_fl_kg_per_val'    => 'w_fl_kg_per_val',    
            'w_fr_kg_per_val'    => 'w_fr_kg_per_val',    
            'w_bl_kg_per_val'    => 'w_bl_kg_per_val',    
            'w_br_kg_per_val'    => 'w_br_kg_per_val',    
            'w_fl_offset'        => 'w_fl_offset',    
            'w_fr_offset'        => 'w_fr_offset',    
            'w_bl_offset'        => 'w_bl_offset',    
            'w_br_offset'        => 'w_br_offset',  
    ];
    protected $output_sensors = [
            't',
            'h',
            'h_i',
            'p',
            'l',
            'bv',
            's_fan_4',
            's_fan_6',
            's_fan_9',
            's_fly_a',
            's_tot',
            't_i',
            't_0',
            't_1',
            'bc_i',
            'bc_o',
            'weight_kg_noOutlier',
            'weight_kg',
            'weight_kg_corrected',
            'net_weight_kg',
            'mean_net_weight_kg',
            'mean_weight_kg',
            'rssi',
            'snr',
            'lat',
            'lon',
            's_bin098_146Hz',
            's_bin146_195Hz',
            's_bin195_244Hz',
            's_bin244_293Hz',
            's_bin293_342Hz',
            's_bin342_391Hz',
            's_bin391_439Hz',
            's_bin439_488Hz',
            's_bin488_537Hz',
            's_bin537_586Hz',     
        ];

    protected $dial_sensors = [
        'weight_kg',
        'weight_kg_corrected',
        't',
        't_i',
        't_0',
        't_1',
        'h',
        'h_i',
        'p',
        'l',
        'bv',
        'rssi',
        'snr',
        's_tot',
        'bc_i',
        'bc_o',
    ];

    protected $hex_colors = [
        'weight_kg'           => 'F29100',
        'weight_kg_corrected' => 'F8B133',
        'weight_kg_noOutlier' => 'B7701F',
        'net_weight_kg'       => 'FCBB5A',
        'mean_net_weight_kg'  => 'FF6B6B',
        'mean_weight_kg'      => 'FF0000',
        'w'                   => 'E68A00',
        'w_v'                 => 'D97706',
        'w_fl'                => 'CA8A04',
        'w_fr'                => 'B45309',
        'w_bl'                => 'A16207',
        'w_br'                => '92400E',
        't'                   => 'FF001D',
        't_i'                 => 'D80D0D',
        't_0'                 => 'E64A19',
        't_1'                 => 'C2185B',
        'h'                   => '09BDEF',
        'h_i'                 => '497EAA',
        'p'                   => '094DA0',
        'l'                   => 'FBC02D',
        'bv'                  => '049717',
        'rssi'                => '7B1FA2',
        'snr'                 => '00897B',
        'bc_i'                => '27820E',
        'bc_o'                => '754B1F',
        's_tot'               => '5E35B1',
        's_fan_4'             => '3949AB',
        's_fan_6'             => '1E88E5',
        's_fan_9'             => '00ACC1',
        's_fly_a'             => '8E24AA',
    ];

    public function run()
    {
        if (PhysicalQuantity::where('abbreviation','-')->count() == 0)
        {
        	PhysicalQuantity::create(['abbreviation'=>'hPa','name'=>'Pressure','unit'=>'hPa']);
        	PhysicalQuantity::create(['abbreviation'=>'V','name'=>'Voltage','unit'=>'V']);
        	$pq = PhysicalQuantity::create(['abbreviation'=>'-','name'=>'-','unit'=>'-']);
        }
        else
        {
        	$pq = PhysicalQuantity::where('name','-')->first();
        }

        foreach ($this->valid_sensors as $abbr => $long) 
        {
        	$name = ucfirst(str_replace('_', ' ', $long));
        	$existing = Measurement::where('abbreviation',$abbr)->first();
        	$showDial = in_array($abbr, $this->dial_sensors) ? 1 : 0;
        	$hexColor = isset($this->hex_colors[$abbr]) ? $this->hex_colors[$abbr] : '333333';

        	if (!$existing)
        	{
        		$pq_id = $pq->id;
        		$show  = in_array($abbr, $this->output_sensors);

        		switch($abbr)
        		{
        			case 't':
        			case 'h':
        				$pq_id = PhysicalQuantity::where('name',$name)->first()->id;
        				break;
        			case 'h_i':
        				$pq_id = PhysicalQuantity::where('name','Humidity')->first()->id;
        				break;
        			case 'weight_kg':
        			case 'weight_kg_corrected':
                    case 'weight_kg_noOutlier':
                    case 'net_weight_kg':
                    case 'mean_net_weight_kg':
                    case 'mean_weight_kg':
        				$pq_id = PhysicalQuantity::where('unit','kg')->first()->id;
        				break;
        			case 't_i':
        			case 't_0':
        			case 't_1':
        				$pq_id = PhysicalQuantity::where('name','Temperature')->first()->id;
        				break;
        			case 'bv':
        				$pq_id = PhysicalQuantity::where('name','Voltage')->first()->id;
        				break;
        			case 'p':
        				$pq_id = PhysicalQuantity::where('name','Pressure')->first()->id;
        				break;
        		}
        		$data  = [
        			'abbreviation'         => $abbr,
        			'show_in_charts'       => $show,
        			'show_in_dials'        => $showDial,
        			'show_in_alerts'       => $showDial,
        			'hex_color'            => $hexColor,
        			'physical_quantity_id' => $pq_id,
        		];
        		Measurement::create($data);
        	}
        	else
        	{
        		$updates = [];
        		if ($showDial && !$existing->show_in_dials) {
        			$updates['show_in_dials'] = 1;
        		}
        		if ($showDial && !$existing->show_in_alerts) {
        			$updates['show_in_alerts'] = 1;
        		}
        		if ((empty($existing->hex_color) || $existing->hex_color === '333333') && $hexColor !== '333333') {
        			$updates['hex_color'] = $hexColor;
        		}
        		if (!empty($updates)) {
        			$existing->update($updates);
        		}
        	}
        }
    }
}
