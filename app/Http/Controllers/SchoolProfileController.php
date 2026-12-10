<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateSchoolProfileRequest;
use App\Models\Institution;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;

class SchoolProfileController extends Controller
{
    public function edit(): RedirectResponse
    {
        return redirect()->route('admin.settings');
    }

    public function update(UpdateSchoolProfileRequest $request): RedirectResponse
    {
        $school = Institution::current();
        $validated = $request->validated();

        unset(
            $validated['logo'],
            $validated['remove_logo'],
            $validated['headmaster_photo'],
            $validated['remove_headmaster_photo'],
            $validated['chairman_photo'],
            $validated['remove_chairman_photo'],
        );

        if ($request->boolean('remove_logo') && $school->logo_path) {
            Storage::disk('public')->delete($school->logo_path);
            $validated['logo_path'] = null;
        }

        if ($request->hasFile('logo')) {
            if ($school->logo_path) {
                Storage::disk('public')->delete($school->logo_path);
            }
            $validated['logo_path'] = $request->file('logo')->store('school', 'public');
        }

        if ($request->boolean('remove_headmaster_photo') && $school->headmaster_photo_path) {
            Storage::disk('public')->delete($school->headmaster_photo_path);
            $validated['headmaster_photo_path'] = null;
        }

        if ($request->hasFile('headmaster_photo')) {
            if ($school->headmaster_photo_path) {
                Storage::disk('public')->delete($school->headmaster_photo_path);
            }
            $validated['headmaster_photo_path'] = $request->file('headmaster_photo')->store('school/headmaster', 'public');
        }

        if ($request->boolean('remove_chairman_photo') && $school->chairman_photo_path) {
            Storage::disk('public')->delete($school->chairman_photo_path);
            $validated['chairman_photo_path'] = null;
        }

        if ($request->hasFile('chairman_photo')) {
            if ($school->chairman_photo_path) {
                Storage::disk('public')->delete($school->chairman_photo_path);
            }
            $validated['chairman_photo_path'] = $request->file('chairman_photo')->store('school/chairman', 'public');
        }

        if (! $request->has('governing_body')) {
            $validated['governing_body'] = $school->governing_body ?? [];
        }

        $validated['mpo_status'] = $request->boolean('mpo_status');

        $school->forceFill($validated)->save();
        Institution::forgetCurrentCache();

        return redirect()->route('admin.settings')
            ->with('flash.message', 'Institution settings updated successfully.');
    }
}
