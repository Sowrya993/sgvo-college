import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"

export default function HomePage() {
  return (
    <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8">
      {/* Hero Section with Sloka */}
      <Card className="mb-8 sm:mb-12 bg-gradient-to-r from-orange-100 to-yellow-100 border-orange-300 shadow-lg animate-fade-in">
        <CardContent className="p-4 sm:p-6 md:p-8 text-center">
          <div className="text-base sm:text-lg md:text-xl font-semibold text-orange-900 leading-relaxed">
            గోరంట్ల దుగ్ధాంబునిధి ప్రభూతో వెంకన్న నామాSమర పారిజాతః।
            <br />
            దిగంత విశ్రాంత గుణైర్జగంతి యశః ప్రసూనై స్సురభీ కరోతి।।
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <div className="grid gap-6 sm:gap-8">
        <Card className="shadow-xl border border-gray-200 bg-white animate-fade-in">
          <CardContent className="p-4 sm:p-6 md:p-8">
            <div className="text-center mb-4 sm:mb-6">
              <p className="text-base sm:text-lg font-semibold text-gray-800 mb-2">
                భారతస్య ప్రతిష్ఠే ద్వే సంస్కృతం - సంస్కృతిస్తథా
              </p>
            </div>

            <div className="prose prose-sm sm:prose-lg max-w-none text-gray-700 leading-relaxed space-y-4 sm:space-y-6">
              <p className="text-sm sm:text-base">
                సంస్కృతం – సంస్కృతి తనకు రెండు కళ్ళుగా భావించి వాటి అభివృద్ధి ద్వారా సమాజాభివృద్ధి తథ్యమని తలంచారు తరింపజేసారు. ప్రకాశం జిల్లా
                నాగులుప్పలపాడు మండలం, తిమ్మసముద్రం గ్రామంలో నిఖిల జగతినుద్దరింపనొక తార పొద్దుపొడిచె. చీకటి పొరలను చీల్చుకుని ఆ తార వెలుగులో వందలజీవితాలను
                తేజోమయం చేసిన పుణ్యమూర్తి, పేదల ఆర్తిని తీర్చిన భవ్యకీర్తి, మహాదాత శ్రీ గోరంట్ల వెంకన్న గారు.
              </p>

              <p className="text-sm sm:text-base">
                వెంకన్న ఆశయసాధనలో సమిధలవుతూ వారసులు ముందడుగు వేసి సంస్కృతాభివృద్ధికి పాటుపడ్డారు. ఆ సంకల్పబలమే ధర్మసంస్కృత పాఠశాల స్థాపన.
                నిత్యాన్నదానం, నిత్య విద్యాదానం బలహీనవర్గాల పాలిట కల్పవల్లి. విద్యాసంస్థల స్థాపనానంతరం 1958లో ఆస్తులన్నీ నిర్విహించడం కష్టమైందని తలచి బంధువులు
                ధర్మదాయ దేవాదాయ శాఖకు అప్పగించారు.
              </p>

              <p className="text-sm sm:text-base">
                శ్రీ గోరంట్ల వెంకన్న ట్రస్టుగా మారటం శుభపరిణామంగా, ట్రస్టు ఆధ్వర్యవంలో 1972 సంవత్సరంలో గొప్పపండితుల సంకల్పబలంతో శ్రీ గోరంట్ల వెంకన్న
                ఓరియంటల్ కళాశాల ప్రారంభమైంది.
              </p>

              <p className="text-sm sm:text-base">
                1972 జూన్ 2వ తేదీన ఎయిడెడ్ కళాశాలగా గుర్తింపు పొంది, 1978లో గ్రాంట్ ఇన్ ఎయిడ్ లో చేరి మహావిద్యాసంస్థగా ఎదిగింది. ఆయన కలలను సాకారం చేస్తూ
                జ్ఞానబోధ వెలిగించిన మహానుభావులు, గొప్పగొప్ప మేధావులు ఈ కళాశాలలో పనిచేసారు.
              </p>

              <p className="text-sm sm:text-base">
                ఎదుటివారికి సహాయపడటానికే వారు జన్మనెత్తారా అన్నట్లు, నేటి సమాజంలో సంస్కృతభాష విలవిలలాడుతుంటే నేనున్నానంటూ ఉవ్వెత్తునెగిరే అలల మాదిరి విద్యార్థుల
                మనోభావాలకు తగ్గట్లు సంస్కృతభాషావ్యాప్తికి ఆయన చేస్తున్న కషి ముత్తాతగారిని మించిందేమో అనిపిస్తుంది.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Faculty Table */}
        <Card className="shadow-xl border border-gray-200 bg-white animate-fade-in">
          <CardContent className="p-4 sm:p-6 md:p-8">
            <h2 className="text-xl sm:text-2xl font-bold text-center mb-4 sm:mb-6 text-gray-800">మా గొప్ప గురువులు</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300 text-sm sm:text-base">
                <thead>
                  <tr className="bg-blue-50">
                    <th className="border border-gray-300 p-2 sm:p-3 text-left font-semibold text-blue-800">
                      గురువుల పేర్లు
                    </th>
                    <th className="border border-gray-300 p-2 sm:p-3 text-left font-semibold text-blue-800">వివరాలు</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      name: "డా.రామచంద్రుల కోటేశ్వరశర్మగారు",
                      details: "రిటైర్డ్, సంస్కృత అధ్యాపకులు, తర్కం, వ్యాకరణ పండితులు",
                    },
                    {
                      name: "డా.గోరంట్ల మదనమోహనరావు గారు",
                      details: "రిటైర్డ్, తెలుగు అధ్యాపకులు, వాస్తు, జ్యోతిషం, నాడీశాస్త్రంలో ప్రసిద్ధి",
                    },
                    {
                      name: "డా.వొలుకుల శివశంకరావు గారు",
                      details: "రిటైర్డ్, తెలుగు అధ్యాపకులు, ప్రముఖ అష్టావధాని, నాన్ స్టాప్ పద్యపఠనంలో గిన్నీస్ బుక్ రికార్డు",
                    },
                    {
                      name: "డా.శిష్ఠి లక్ష్మీ కుమారశర్మగారు",
                      details: "రిటైర్డ్, సంస్కృత అధ్యాపకులు, తర్కం మరియు సాహిత్యంలో భారతదేశంలో పేరెన్నిక గలవారు",
                    },
                    {
                      name: "డా.అన్నదానం చిదంబరశాస్త్రిగారు",
                      details: "రిటైర్డ్, తెలుగు అధ్యాపకులు, రామాయణంలో హనుమంతుని జన్మస్థలం నిర్ణయించిన మహానుభావుడు",
                    },
                    {
                      name: "డా.సూరం శ్రీనివాసరావు గారు",
                      details: "రిటైర్డ్, సంస్కృత అధ్యాపకులు, అష్టావధాని, శతావధాని, మహాభారతం అనువదించారు",
                    },
                    {
                      name: "డా.ఈమని వెంకట సత్యనారాయణగారు",
                      details: "రిటైర్డ్, సంస్కృత అధ్యాపకులు, అలంకారసాహిత్యంలో గొప్పపండితులు మరియు ప్రముఖ కవి",
                    },
                    {
                      name: "డా.మేళ్ళ చెరువు సుబ్రహ్మణ్యశాస్త్రి గారు",
                      details: "రిటైర్డ్, సంస్కృత అధ్యాపకులు, సాహిత్యంలో పండితులు, గొప్పకవి",
                    },
                    {
                      name: "డా.ముళ్ళపూడి విశ్వనాథశాస్త్రి గారు",
                      details: "రిటైర్డ్, సంస్కృత అధ్యాపకులు, తర్కశాస్త్ర పండితులు",
                    },
                    {
                      name: "డా.తాళ్ళూరి ఆంజనేయులుగారు",
                      details: "రిటైర్డ్, తెలుగు అధ్యాపకులు, ఎక్స్-కంట్రోలర్ ఆఫ్ ఎగ్జామినర్, విద్యాపీఠం-తిరుపతి",
                    },
                    {
                      name: "డా.బొల్లినేని కోటేశ్వరరావు గారు",
                      details: "రిటైర్డ్, ఇంగ్లీషు అధ్యాపకులు, ప్రముఖకవి",
                    },
                  ].map((faculty, index) => (
                    <tr key={index} className={cn("hover:bg-gray-50", index % 2 === 1 ? "bg-gray-50" : "")}>
                      <td className="border border-gray-300 p-2 sm:p-3 font-medium text-xs sm:text-sm">
                        {faculty.name}
                      </td>
                      <td className="border border-gray-300 p-2 sm:p-3 text-xs sm:text-sm">{faculty.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Final Sloka */}
        <Card className="bg-gradient-to-r from-blue-100 to-indigo-100 border-blue-300 shadow-lg animate-fade-in">
          <CardContent className="p-4 sm:p-6 md:p-8 text-center">
            <div className="text-base sm:text-lg md:text-xl font-semibold text-blue-900 leading-relaxed">
              నమామి గో. వేంకన్న పాదపంకజం కరోమి గో.వేంకన్నపూజనం సదా ।<br />
              వదామి గో.వేంకన్న నామ నిర్మలం స్మరామి గో.వేంకన్న తత్త్వమవ్యయమ్ ।।
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
