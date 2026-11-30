<?php

use Illuminate\Database\Seeder;
use App\Permission;
use App\Role;

class DashboardPermissionSeeder extends Seeder
{
    /**
     * Seed the optional dashboard permission and non-admin role.
     *
     * Note: App\User::getPermissionsAttribute() exposes permissions only from
     * roles other than 'superadmin' and 'admin', so 'dashboard' must live on
     * its own role.
     *
     * @return void
     */
    public function run()
    {
        $permission = Permission::firstOrCreate(
            ['name' => 'dashboard'],
            [
                'display_name' => 'Dashboard',
                'description'  => 'Allow users to create and manage public dashboards',
            ]
        );

        $role = Role::firstOrCreate(
            ['name' => 'dashboard'],
            [
                'display_name' => 'Dashboard user',
                'description'  => 'User is allowed to create and manage public dashboards',
            ]
        );

        if (!$role->permissions()->where('name', 'dashboard')->exists()) {
            $role->attachPermission($permission);
        }
    }
}
