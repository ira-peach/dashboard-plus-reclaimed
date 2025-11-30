========================
Dashboard Plus Reclaimed
========================

Situation
=========

I will avoid speculation where at all possible.  What is understood that
happened is that dragongirlsnout, the extension creator and maintainer of
Dashboard Plus, had taken actions around November 27, 2025 to modify the
extension in two primary ways:

1. Update the Tumblr banner logo in the upper left of the desktop view to say
   "tumblr hates trans women" (agreed).
2. Release versions 1.9.0 and onward under a non-distribution license.  This
   license is not viewable via archive.org, and was likely not snapshot in
   time.

Shortly after these changes, the extension seemed to be removed from the
Mozilla extension site and the Github repository deleted.  While the Github
repository does have snapshots on archive.org indicating GNU GPL licensing, the
Mozilla extensions site indicates MIT licensing.

Either license will work for the reclamation project, but the MIT license is
the one that shows the most provenance as a download of the source code was
obtainable.

Reclamation
===========

This source code was reclaimed from the 1.8.3 source code as it was hosted on
the Mozilla extension marketplace, released under the MIT license.

Plan
====

First is to get the extension remade and uploaded to the Mozilla extensions
website again.  This will likely include a rename of the extension to avoid
confusion.

Next will be to maintain the extension.  All new additions are planned to be
made under the GNU AGPLv3.

License
=======

Default license
---------------

All code reclaimed for the Dashboard-Plus extension is marked via header under
the MIT license, attribution dragongirlsnout.  If a header is not possible (for
example, compiled icons and such), then presume that the license is the following:

    Copyright 2025 dragongirlsnout

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the “Software”), to
    deal in the Software without restriction, including without limitation the
    rights to use, copy, modify, merge, publish, distribute, sublicense, and/or
    sell copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in
    all copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
    FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
    IN THE SOFTWARE.

Non-default license
-------------------

All minified library code under libraries/ has been given the correct
attribution, despite the minified sources often being distributed without them
by their official vendors.  The intent here is to be exhaustive while the
extension code is under reclamation until additions are made under a different
license.
