// Sites Robin has worked on that have no project page. Each line: address | name | type of site | extra.
// gulf: clients in the UAE and the Gulf, shown first on the Work page.
// mixed: a mix of builds, redesigns, edits and maintenance. No label on a single site unless our records back it.
// edits: he only made changes. extra = the screenshot slug; no extra puts the site in the text list.
const read = (group, s) => s.trim().split('\n').map(l => { const [h, name, line, slug] = l.split('|').map(x => x.trim()); return { group, url: `https://${h}/`, name, line, slug }; });

export const more = [
...read('gulf', `
gebalgroup.com | Gebal Group | Playgrounds and outdoor spaces across the GCC. WordPress. | gebal-group
houseofperfumes.com | House of Perfumes | Perfume shop in the UAE. Shopify. | house-of-perfumes
padelkultstore.com | Padel Kult | Padel shop in Dubai. Shopify. | padel-kult
footballkult.com | Football Kult | Football shirt shop in Dubai. Edits. | football-kult
`),
...read('mixed', `
somacollection.com.au | SOMA Collection | Private gym in central Sydney. | soma
clarencehouse.com.au | Clarence House | Wedding and event venues in Sydney. | clarence-house
pierrehaddad.com | Pierre Haddad | Hair salon and shop in Sydney. Shopify. | pierre-haddad
dcsmoke.com.au | DC Smoke | Smoke alarm services. My build, from Figma to WordPress. | dc-smoke
5stargrannyflats.com.au | 5 Star Granny Flats | Granny flat builders in Sydney. | five-star-granny-flats
testtagcourses.com.au | Test Tag Courses | Electrical safety courses. | test-tag-courses
jgvertical.com.au | JG Vertical | Rope access for high-rise buildings. | jg-vertical
anytimefinance.com.au | Anytime Finance | Finance broker. | anytime-finance
brocfinance.com.au | Broc Finance | Business and commercial finance. | broc-finance
strataunited.com.au | Strata United | Strata management in Sydney. | strata-united
thetlcdentist.com.au | The TLC Dentist | Dental practice in Sydney. | tlc-dentist
purereformer.sydney | Pure Reformer | Reformer Pilates offer page. | pure-reformer
hortculture.com.au | Hort Culture | Garden care in Sydney. | hort-culture
mhwindowtinting.com.au | MH Window Tinting | Car and window tinting. | mh-window-tinting
twoconnect.com.au | Twoconnect | Offshore teams for businesses. | twoconnect
alliancecorp.com.au | AllianceCorp | Property investment advice. | alliancecorp
lannockstratafinance.com | Lannock Strata Finance | Loans for strata buildings. | lannock
limeplumbing.com.au | Lime Plumbing | Plumbers in Sydney. | lime-plumbing
24hrtradeservices.com.au | 24 Hour Trade Services | Plumbing, electrical and air conditioning. | trade-services-24
auzair.com.au | AuzAir | Air conditioning in Sydney. | auzair
kukucleaningsupplies.com.au | KUKU Cleaning Supplies | Cleaning products shop. Shopify. | kuku
newimageheatingandcooling.com.au | New Image Heating and Cooling | Heating and cooling in Melbourne. | new-image
samedayguttercleaning.com.au | Same Day Gutter Cleaning | Gutter cleaning in Melbourne. | same-day-gutter
pgmplumbing.com.au | PGM Plumbing | Plumbers in Sydney. | pgm-plumbing
coollivingaircon.com.au | Cool Living Air Conditioning | Air conditioning in Sydney. | cool-living
acgairconditioningcanberra.com.au | ACG Air Conditioning Canberra | Air conditioning
airconditioningguys.com.au | ACG Air Conditioning Guys | Air conditioning
airenvironmental.com.au | Air Environmental | Commercial air systems
alsco.co.nz | Alsco Uniforms New Zealand | Uniform and linen rental
alsco.com.sg | Alsco Uniforms Singapore | Uniform and linen rental
azoogi.com.au | Azoogi | LED lighting
brillare.net.au | Brillare | Electricians
centralcoastskiphire.com.au | Central Coast Skip Hire | Skip bin hire
cprpestservices.com.au | CPR Pest Services | Pest control
emergencyplumbingservicesydney.com.au | Emergency Plumbing Service Sydney | Plumbing landing page
flowsafepl.com.au | Flowsafe Plumbing | Plumbing
gemin3airconditioning.com.au | Gemin3 Air Conditioning | Air conditioning
highwaytruckdrivingschool.com.au | Highway Truck Driving School | Truck licence training
hrtsolarandelectrical.com.au | HRT Solar and Electrical | Solar landing page
hunterpropertymaintenance.com.au | Hunter Property Maintenance | Property maintenance landing page
kingandsonsheatingandcooling.com.au | King and Sons Heating and Cooling | Heating and cooling
knockdownpestcontrol.com.au | Knock Down Pest Control | Pest control
mesh-storage.com.au | Mesh Storage | Storage cage shop
mrgrout.com.au | Mr Grout | Tile and grout restoration
onyxgym.com.au | Onyx Gym | Gym
paragonair.com.au | Paragon Air | Air conditioning
recyclingservicesnsw.com.au | EBH Environmental | Recycling services
skyconair.com.au | Skycon Air | Air conditioning
solarbatterygroup.com.au | Solar Battery Group | Home batteries
spadentalryde.com.au | Spa Dental Ryde | Dental clinic
swiftaircon.com.au | Swift Air Conditioning | Air conditioning
sydneypodiatricsurgery.com.au | Sydney Podiatric Surgery | Foot and ankle clinic
`),
...read('edits', `
www.thepianoshop.com.au | Boyds The Piano Shop | Piano shop. | piano-shop
oak-tree.com.au | Oak Tree | Early learning centres. | oak-tree
www.allwoodstairs.com.au | Allwood Stairs | Custom timber staircases. | allwood-stairs
fyx.finance | FYX Finance | Home and business finance. | fyx-finance
arverlaw.com.au | Arver Law | Property lawyers. | arver-law
www.drrubbish.com.au | Dr. Rubbish | Rubbish removal in Melbourne. | dr-rubbish
explicitkitchens-joinery.com.au | Explicit Kitchens and Joinery | Kitchens and wardrobes. | explicit-kitchens
alldayplumbing.com.au | All Day Plumbing | Plumbing
ampmemergencyplumbing.com.au | AM:PM Emergency Plumbing | Plumbing
aslpestcontrol.com.au | ASL Pest Control | Pest control
atelierbathrooms.com.au | Atelier Bathrooms | Bathroom renovations
australianhostingsolutions.com.au | Australian Hosting Solutions | Web hosting
aviradental.com.au | Avira Dental | Dental clinic
baysidevets.com.au | Bayside Vets | Vet clinics
belmoremedical.com.au | Belmore Medical | Medical centre
brisbanelasercuttingservices.com.au | Brisbane Laser Cutting | Metal work
cranebrooksecurity.com.au | Cranebrook Security | Security systems
www.doric.com.au | Doric | Door and window hardware
draininspector.com.au | SPS Drain Inspection | Drain inspection
drytechrestorationservices.com.au | DryTech | Restoration services
electrifyyourhomevic.com.au | Electrify Your Home VIC | Home energy
elephantsfoot.com.au | Elephants Foot | Waste management
ewexcavationconcreting.com.au | East West Excavation | Excavation and concreting
fencingcomponents.com.au | Fencing Components | Fencing shop
fixnflowblockeddrains.com.au | Fix N Flow Blocked Drains | Plumbing
fixnflowpiperelining.com.au | Fix N Flow Pipe Relining | Plumbing
floodservicesmelbourne.com.au | Flood Services Melbourne | Flood restoration
gro-urbanoasis.com.au | Gro Urban Oasis | Homeware shop
haydentradegroup.com.au | Hayden Trade Group | Office fitouts
heroelectrical.com.au | Hero Electrical | Electricians
herogasheaterservice.com.au | Hero Gas Heating | Gas heating
hotwater.oncallplumber.com.au | On Call Hot Water | Plumbing
jaycoplumbing.com.au | Jayco Plumbing | Plumbing
kingandsonselectrical.com.au | King and Sons Electrical | Electricians
localboroondaratradie.com.au | Local Boroondara Tradies | Trades
localsoutheastplumbermelbourne.com.au | South East Plumber | Plumbing
marketingangels.com.au | Marketing Angels | Marketing agency
nccoastremovals.com.au | NC Coast Removals | Removalists
newimagetradeservices.com.au | New Image Trade Services | Trades
nswtradeservices.com.au | NSW Trade Services | Trades, with nine service sites
pestcontrolperth.info | Pest Control Perth | Pest control
precisecarpetcleaning.com.au | Precise Carpet Cleaning | Carpet cleaning
quickdryhobart.com.au | Quick Dry Hobart | Water damage
resultslaserclinic.com.au | Results Laser Clinic | Laser and skin clinics
seqblockeddrains.com.au | SEQ Blocked Drains | Plumbing
shimmerglasscleaning.com.au | Shimmer | Window cleaning
snapsolar.com.au | Snap Solar | Solar panels
spspropertymaintenance.com.au | SPS Property Maintenance | Handyman services
spspropertyservices.com.au | SPS Property Services | Property maintenance
svsolar.com.au | SV Solar | Solar panels
www.sydneytimberflooring.com.au | Sydney Timber Flooring | Timber flooring
waterextractionsydney.com.au | Water Extraction Sydney | Water damage
`),
];
