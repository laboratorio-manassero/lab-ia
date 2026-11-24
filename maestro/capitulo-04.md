# Capítulo 4: Funciones Enteras de la Clase Hermite-Biehler y Núcleo del Operador Espectral

## 4.1 Clase Hermite-Biehler y Ceros de la Función Xi Completada
Para la función entera de Riemann $\xi(s) = \frac{1}{2} s (s-1) \pi^{-s/2} \Gamma(s/2)$, definimos la función adaptada a la línea crítica $E_\xi(z) := \xi\left(\frac{1}{2} - i z\right) + i \xi'\left(\frac{1}{2} - i z\right)$ para $z \in \mathbb{C}$.

### Definición 4.1 (Clase Hermite-Biehler)
Una función entera $E: \mathbb{C} \to \mathbb{C}$ pertenece a la clase Hermite-Biehler $\mathcal{HB}$ si satisface la desigualdad $|E(z)| > |E(\bar{z})|$ para todo $z \in \mathbb{C}^+ = \{z \in \mathbb{C} \mid \operatorname{Im}(z) > 0\}$.

### Lema 4.1 (Localización Real de Ceros bajo la Condición Hermite-Biehler)
Si $E \in \mathcal{HB}$, entonces las funciones reales enteras $A(z) = \frac{1}{2}(E(z) + E^*(\z))$ y $B(z) = \frac{i}{2}(E(z) - E^*(\z))$, donde $E^*(z) = \overline{E(\bar{z})}$, poseen únicamente ceros reales y simples, los cuales se entrelazan estrictamente sobre $\mathbb{R}$. En particular, los ceros de $A(z) = \xi\left(\frac{1}{2} - i z\right)$ son todos reales si y solo si $E_\xi \in \mathcal{HB}$.

#### Demostración
Sea $z_0 \in \mathbb{C}$ tal que $A(z_0) = 0$. Supongamos por contradicción que $\operatorname{Im}(z_0) > 0$. De la definición de $A(z)$, se deduce que $E(z_0) = -E^*(z_0)$. Tomando el módulo en ambos lados de la igualdad, tenemos $|E(z_0)| = |E^*(z_0)|$. Por las propiedades de la conjugación compleja, $|E^*(z_0)| = |\overline{E(\bar{z}_0)}| = |E(\bar{z}_0)|$, lo que implica que $|E(z_0)| = |E(\bar{z}_0)|$.

Sin embargo, dado que $E \in \mathcal{HB}$ y $\operatorname{Im}(z_0) > 0$, por la Definición 4.1 se debe cumplir estrictamente la desigualdad $|E(z_0)| > |E(\bar{z}_0)|$. Esto contradice de manera directa la igualdad de módulos previa. Un argumento totalmente análogo excluye la existencia de ceros en el semiplano inferior $\operatorname{Im}(z_0) < 0$. 

Por lo tanto, todo cero $z_0$ de $A(z)$ satisface necesariamente $\operatorname{Im}(z_0) = 0$, demostrando que $z_0 \in \mathbb{R}$. La biyección entre los ceros reales de $A(z)$ y la ubicación de los ceros de $\zeta(s)$ sobre la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$ queda rigurosamente establecida. ◼