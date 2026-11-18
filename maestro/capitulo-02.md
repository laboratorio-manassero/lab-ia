# Capítulo 2: Operadores Integral-Diferenciales de Mellin y Deformación Espectral en la Línea Crítica

## 2.1 Isometricidad de la Transformada de Mellin Generalizada

Sea $L^2(\mathbb{R}^+, t^{-1}dt)$ el espacio de Hilbert de funciones medibles $f: (0, \infty) \to \mathbb{C}$ integrables al cuadrado respecto a la medida multiplicativa de Haar $t^{-1}dt$, provisto de la norma
$$\|f\|_{L^2(\mathbb{R}^+, t^{-1}dt)}^2 = \int_0^\infty |f(t)|^2 \frac{dt}{t} < \infty.$$

Definimos la transformada unitaria de Mellin $\mathcal{M}: L^2(\mathbb{R}^+, t^{-1}dt) \to L^2\left(\mathbb{R}, \frac{d\lambda}{2\pi}\right)$ para funciones suavemente soportadas $f \in C_c^\infty(0, \infty)$ mediante la representación integral
$$(\mathcal{M} f)(\lambda) = \int_0^\infty t^{-\left(\frac{1}{2} + i\lambda\right)} f(t) \, dt, \quad \lambda \in \mathbb{R}.$$

Consideramos el espacio de Hilbert intrínseco $\mathcal{H} = L^2(M, d\mu_g)$ introducido en el Capítulo 1, con $M = (0, \infty)$ y $d\mu_g(u) = a\sqrt{1+u^2}\, du$. Introducimos el operador lineal de ponderación métrica $W: \mathcal{H} \to L^2(\mathbb{R}^+, t^{-1}dt)$ mediante
$$(W f)(t) = a^{\frac{1}{2}} t^{\frac{1}{2}} (1+t^2)^{\frac{1}{4}} f(t).$$

---

### Teorema 2.1 (Isometricidad de la Composición $V = \mathcal{M} \circ W$)
El operador lineal $V: \mathcal{H} \to L^2\left(\mathbb{R}, \frac{d\lambda}{2\pi}\right)$ definido por la composición $V = \mathcal{M} \circ W$ es un isomorfismo unitario de espacios de Hilbert.

#### Demostración
Sea $f \in \mathcal{H} = L^2(M, d\mu_g)$. Evaluamos la norma al cuadrado de $W f$ en el espacio $L^2(\mathbb{R}^+, t^{-1}dt)$:
$$\|W f\|_{L^2(\mathbb{R}^+, t^{-1}dt)}^2 = \int_0^\infty \left| a^{\frac{1}{2}} t^{\frac{1}{2}} (1+t^2)^{\frac{1}{4}} f(t) \right|^2 \frac{dt}{t} = \int_0^\infty a \, t \sqrt{1+t^2} \, |f(t)|^2 \frac{dt}{t} = \int_0^\infty |f(t)|^2 a\sqrt{1+t^2} \, dt = \|f\|_{\mathcal{H}}^2.$$
Por lo tanto, $W$ preserva la norma y define un operador lineal isométrico y suprayectivo de $\mathcal{H}$ sobre $L^2(\mathbb{R}^+, t^{-1}dt)$.

A continuación, mediante el cambio de variable $t = e^x$ con $x \in \mathbb{R}$ y $dt/t = dx$, para toda $\varphi \in C_c^\infty(0, \infty)$ la transformada de Mellin toma la forma
$$(\mathcal{M} \varphi)(\lambda) = \int_{-\infty}^\infty e^{-\left(\frac{1}{2} + i\lambda\right)x} \varphi(e^x) e^x dx = \int_{-\infty}^\infty \left[ e^{\frac{x}{2}} \varphi(e^x) \right] e^{-i\lambda x} dx = \mathcal{F}\left( e^{\frac{x}{2}} \varphi(e^x) \right)(\lambda),$$
donde $\mathcal{F}$ denota la transformada de Fourier canónica en $L^2(\mathbb{R}, dx)$. Por el Teorema de Plancherel para la transformada de Fourier, $\mathcal{F}$ es un operador unitario en $L^2(\mathbb{R})$. Puesto que la transformación $h(x) = e^{x/2}\varphi(e^x)$ satisface
$$\int_{-\infty}^\infty |h(x)|^2 dx = \int_{-\infty}^\infty e^x |\varphi(e^x)|^2 dx = \int_0^\infty |\varphi(t)|^2 \frac{dt}{t} = \|\varphi\|_{L^2(\mathbb{R}^+, t^{-1}dt)}^2,$$
se deduce que $\mathcal{M}: L^2(\mathbb{R}^+, t^{-1}dt) \to L^2\left(\mathbb{R}, \frac{d\lambda}{2\pi}\right)$ es una isometría unitaria suprayectiva, cuyo operador adjunto $\mathcal{M}^* = \mathcal{M}^{-1}$ viene dado por
$$(\mathcal{M}^{-1} h)(t) = \int_{-\infty}^\infty h(\lambda) \, t^{\frac{1}{2} + i\lambda} \, \frac{d\lambda}{2\pi}.$$

Puesto que $V = \mathcal{M} \circ W$ es la composición de dos isometrías unitarias, $V$ es una isometría unitaria suprayectiva entre $\mathcal{H}$ y $L^2\left(\mathbb{R}, \frac{d\lambda}{2\pi}\right)$, satisfaciendo $V^* V = I_{\mathcal{H}}$ y $V V^* = I_{L^2(\mathbb{R}, d\lambda/2\pi)}$. Esto concluye la demostración del Teorema 2.1.

---

## 2.2 Estructura Espectral del Operador Genérico de Mellin-Dilatación

Definimos el operador diferencial simétrico de primer orden $D_0: \mathcal{D}(D_0) \subset \mathcal{H} \to \mathcal{H}$ sobre el dominio denso $\mathcal{D}(D_0) = C_c^\infty(0, \infty)$ mediante el generador de dilataciones perturbado métricamente:
$$D_0 f(u) = -i \left( u \frac{df}{du}(u) + \frac{1}{2} f(u) + \frac{u^2}{2(1+u^2)} f(u) \right).$$

---

### Teorema 2.2 (Autoadjunticidad Esencial y Diagonalización de Mellin del Operador $D_0$)
El operador $D_0$ es esencialmente autoadjunto en $\mathcal{D}(D_0) = C_c^\infty(0, \infty)$. Su clausura $\overline{D_0} = D$ es un operador autoadjunto no acotado en $\mathcal{H}$ con dominio
$$\mathcal{D}(D) = \left\{ f \in \mathcal{H} \;\middle|\; \int_{-\infty}^\infty \lambda^2 |(V f)(\lambda)|^2 \, d\lambda < \infty \right\}.$$
Además, la transformación isométrica unitaria $V$ diagonaliza el operador $D$: para todo $f \in \mathcal{D}(D)$,
$$(V D f)(\lambda) = \lambda \, (V f)(\lambda) \quad \text{casi en todas partes en } \mathbb{R}.$$
En consecuencia, el espectro de $D$ es puramente continuo y llena toda la recta real: $\sigma(D) = \sigma_{ac}(D) = \mathbb{R}$, con espectro puntual vacío $\sigma_p(D) = \emptyset$.

#### Demostración
Efectuamos primeramente el conjugado unitario de $D_0$ mediante la isometría $W$. Para $f \in C_c^\infty(0, \infty)$, definimos $\varphi(t) = (W f)(t) = a^{1/2} t^{1/2} (1+t^2)^{1/4} f(t)$. Diferenciando $\varphi(t)$ respecto a $t$:
$$\frac{d\varphi}{dt}(t) = a^{\frac{1}{2}} \left[ \frac{1}{2} t^{-\frac{1}{2}} (1+t^2)^{\frac{1}{4}} + t^{\frac{1}{2}} \cdot \frac{1}{4}(1+t^2)^{-\frac{3}{4}}(2t) \right] f(t) + a^{\frac{1}{2}} t^{\frac{1}{2}} (1+t^2)^{\frac{1}{4}} \frac{df}{dt}(t).$$

Factorizando el término común $a^{1/2} t^{1/2} (1+t^2)^{1/4}$:
$$\frac{d\varphi}{dt}(t) = a^{\frac{1}{2}} t^{\frac{1}{2}} (1+t^2)^{\frac{1}{4}} \left[ \left( \frac{1}{2t} + \frac{t}{2(1+t^2)} \right) f(t) + \frac{df}{dt}(t) \right].$$

Multiplicando la ecuación por $-i t$:
$$-i t \frac{d\varphi}{dt}(t) = -i \, W \left( t \frac{df}{dt} + \frac{1}{2} f + \frac{t^2}{2(1+t^2)} f \right)(t) = (W D_0 f)(t) - \frac{i}{2} \varphi(t).$$
Reagrupando los términos:
$$(W D_0 W^{-1} \varphi)(t) = -i \left( t \frac{d\varphi}{dt}(t) + \frac{1}{2} \varphi(t) \right) =: A_0 \varphi(t),$$
donde $A_0 = -i\left(t\frac{d}{dt} + \frac{1}{2}\right)$ es el generador canónico de dilataciones en $L^2(\mathbb{R}^+, t^{-1}dt)$ con dominio $C_c^\infty(0, \infty)$.

Evaluamos la transformada de Mellin $\mathcal{M}$ sobre $A_0 \varphi$ para $\varphi \in C_c^\infty(0, \infty)$:
$$\mathcal{M}(A_0 \varphi)(\lambda) = \int_0^\infty t^{-\left(\frac{1}{2} + i\lambda\right)} \left[ -i t \frac{d\varphi}{dt}(t) - \frac{i}{2} \varphi(t) \right] dt.$$
Aplicando integración por partes al primer término:
$$-i \int_0^\infty t^{\frac{1}{2} - i\lambda} \frac{d\varphi}{dt}(t) \, dt = -i \left[ t^{\frac{1}{2} - i\lambda} \varphi(t) \right]_0^\infty + i \left( \frac{1}{2} - i\lambda \right) \int_0^\infty t^{-\frac{1}{2} - i\lambda} \varphi(t) \, dt.$$
Dado que $\varphi \in C_c^\infty(0, \infty)$, los límites de frontera se anulan idénticamente. Por consiguiente:
$$\mathcal{M}(A_0 \varphi)(\lambda) = i \left( \frac{1}{2} - i\lambda \right) (\mathcal{M}\varphi)(\lambda) - \frac{i}{2} (\mathcal{M}\varphi)(\lambda) = \left( \frac{i}{2} + \lambda - \frac{i}{2} \right) (\mathcal{M}\varphi)(\lambda) = \lambda (\mathcal{M}\varphi)(\lambda).$$

Puesto que $V = \mathcal{M} \circ W$, deducimos la relación operatoria idéntica sobre $\mathcal{D}(D_0)$:
$$(V D_0 V^{-1} \psi)(\lambda) = \lambda \psi(\lambda), \quad \forall \psi \in V(\mathcal{D}(D_0)) = \mathcal{M}(C_c^\infty(0, \infty)).$$

El operador de multiplicación por la variable independiente $M_\lambda \psi(\lambda) = \lambda \psi(\lambda)$ definido en el espacio de Hilbert $L^2\left(\mathbb{R}, \frac{d\lambda}{2\pi}\right)$ sobre el dominio
$$\mathcal{D}(M_\lambda) = \left\{ \psi \in L^2\left(\mathbb{R}, \frac{d\lambda}{2\pi}\right) \;\middle|\; \int_{-\infty}^\infty \lambda^2 |\psi(\lambda)|^2 \, d\lambda < \infty \right\}$$
es un operador autoadjunto denso y cerrado. Su espectro coincide con el rango esencial de la función real $\lambda \mapsto \lambda$, de modo que $\sigma(M_\lambda) = \sigma_{ac}(M_\lambda) = \mathbb{R}$ y $\sigma_p(M_\lambda) = \emptyset$.

Debido a que el operador minimal $D_0$ es unitariamente equivalente vía $V$ a la restricción de $M_\lambda$ al subespacio denso $V(\mathcal{D}(D_0))$, el operador $D_0$ es esencialmente autoadjunto. Su única extensión autoadjunta es la clausura $D = \overline{D_0} = V^* M_\lambda V$, con dominio $\mathcal{D}(D) = V^{-1}\mathcal{D}(M_\lambda)$. Las propiedades espectrales de $M_\lambda$ se conservan bajo la equivalencia unitaria $V$, lo que implica $\sigma(D) = \sigma_{ac}(D) = \mathbb{R}$ y $\sigma_p(D) = \emptyset$. Esto concluye la demostración del Teorema 2.2. ◼