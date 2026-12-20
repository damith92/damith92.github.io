# Damith Senadeera

This repository powers [damith92.github.io](https://damith92.github.io/). The profile, research and career history live in [index.html](index.html). The [GitHub Pages workflow](.github/workflows/jekyll-gh-pages.yml) builds the site with Jekyll whenever changes reach `master`.

## Preview the site

Open `index.html` directly to review the page. To check downloads over HTTP, run this from the project folder in PowerShell and visit [localhost:8000](http://localhost:8000/).

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

Press Ctrl+C to stop the server. This simple preview serves the main page and assets. GitHub runs Jekyll to generate redirects and the sitemap.

## Publish future updates

For a text change, edit [index.html](https://github.com/damith92/damith92.github.io/edit/master/index.html) on GitHub and commit to `master`. GitHub Actions will publish the change. To edit locally, follow the steps below.

Run these commands in the repository folder. The first two confirm that this is the intended checkout and show the files that will change.

```powershell
git status --short --branch
git remote -v
```

The branch should be `master` and the remote should point to `damith92/damith92.github.io`. For a profile text change, stage the homepage and review the summary. If you also changed styles, figures or the public CV, add those files by name.

```powershell
git add -- index.html
git diff --cached --stat
git diff --cached --check
```

Once the staged list contains only the intended public files, commit and push.

```powershell
git commit -m "Update research interests"
git push origin master
```

1. Follow the latest [GitHub Actions run](https://github.com/damith92/damith92.github.io/actions/workflows/jekyll-gh-pages.yml). A successful build and deploy updates the existing address.
2. Check the [homepage](https://damith92.github.io/), [publications](https://damith92.github.io/publications/) and [CV](https://damith92.github.io/cv/) in a private browser window. If an old version appears, wait a few minutes and refresh with Ctrl+F5.
3. If no deployment starts, check [Settings → Pages](https://github.com/damith92/damith92.github.io/settings/pages). Under **Build and deployment**, the source for this workflow is **GitHub Actions**. Use **Run workflow** on the Actions page for `master` to retry. See [GitHub’s Pages configuration guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
4. If Git reports newer remote commits, fetch them and review the differences before integrating. Avoid force-pushing over someone else’s work.

## Maintain the profile

| Update | What to edit |
| --- | --- |
| Bio and availability | Edit the section with `id="about"` in `index.html`. When the search ends, remove the paragraph with `class="available"` and update the footer. |
| Research interests | Edit `id="research"` in `index.html`. Link each topic to the corresponding publication or role using its ID, such as `href="#fusemamba"`. |
| Workshop roles, teaching and reviewing | Edit `id="service"` in `index.html`. Link workshop roles to the organisers’ pages. |
| Role or affiliation | Update the experience and education sections, the metadata at the top of the page, and the short profile in `_config.yml`. |
| Papers | Copy an entire `<article class="paper">` block in the publications section. Give it a unique ID and update the title, authors, venue, summary and links. Use `data-first` for first-author papers. Save the figure in `images/publications/`. Set the image link, dimensions, alt text and caption, and point `data-source` to the PDF page with the figure. Use a single entry for a preprint and its conference version. |
| WACV | The featured article has `id="avis-mamba"`. After the conference, update the highlighted sentence in the bio and the acceptance link in the article. The image is Figure 2 from the paper. |
| Portrait | Replace `images/profile.jpg` with a square JPEG. |
| Public CV | Keep the editable Word file and PDF in `CVs/Latest/` and previous versions in `CVs/Archive/`. Git and Jekyll ignore the local `CVs/` folder. After checking the PDF for private details, run `Copy-Item -LiteralPath CVs/Latest/Damith_Senadeera_CV.pdf -Destination files/Damith_Senadeera_CV.pdf` and stage only the public copy with `git add -- files/Damith_Senadeera_CV.pdf`. |
| Appearance and controls | Edit `assets/css/profile.css` and `assets/js/profile.js`. The primary content works with JavaScript disabled. |

The files in `_pages` and `_publications` preserve older URLs, including `/about/`, `/resume/`, `/cv/`, `/publications/` and the older individual paper links. Keep their target anchors when moving sections. The direct PDF path belongs to the PDF itself.

## Credits

This repository started from [Academic Pages](https://github.com/academicpages/academicpages.github.io), based on [Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes). See [LICENSE](LICENSE). The profile uses [Inter](assets/fonts/inter-LICENSE.txt) and the existing [Font Awesome Brands](https://fontawesome.com/license/free) font.
